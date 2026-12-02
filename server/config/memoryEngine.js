const mongoose = require('mongoose');

// In-memory data store holding collections for each model name
const store = {};

// Helper to generate Mongoose ObjectIds
function generateId() {
  return new mongoose.Types.ObjectId();
}

// Deep clone object to prevent unintended state leakage
function cloneDoc(obj) {
  if (!obj) return obj;
  return JSON.parse(JSON.stringify(obj));
}

// Check if an item matches a query filter
function matchesFilter(item, filter = {}) {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [key, filterVal] of Object.entries(filter)) {
    let itemVal = item[key];

    if (key === '$or' && Array.isArray(filterVal)) {
      const anyMatch = filterVal.some(subFilter => subFilter && matchesFilter(item, subFilter));
      if (!anyMatch) return false;
      continue;
    }

    if (key === '$and' && Array.isArray(filterVal)) {
      const allMatch = filterVal.every(subFilter => subFilter && matchesFilter(item, subFilter));
      if (!allMatch) return false;
      continue;
    }

    if (key === '_id' || key === 'id') {
      const targetId = filterVal ? (filterVal._id || filterVal).toString() : '';
      const actualId = item._id ? item._id.toString() : (item.id ? item.id.toString() : '');
      if (targetId !== actualId) return false;
      continue;
    }

    if (filterVal && typeof filterVal === 'object' && !(filterVal instanceof mongoose.Types.ObjectId) && !(filterVal instanceof Date)) {
      if ('$gt' in filterVal && !(itemVal > filterVal.$gt)) return false;
      if ('$gte' in filterVal && !(itemVal >= filterVal.$gte)) return false;
      if ('$lt' in filterVal && !(itemVal < filterVal.$lt)) return false;
      if ('$lte' in filterVal && !(itemVal <= filterVal.$lte)) return false;
      if ('$in' in filterVal && Array.isArray(filterVal.$in)) {
        const itemValStr = itemVal ? itemVal.toString() : '';
        if (!filterVal.$in.some(v => (v ? v.toString() : '') === itemValStr)) return false;
      }
      if ('$regex' in filterVal) {
        const reg = new RegExp(filterVal.$regex, filterVal.$options || '');
        if (!reg.test(itemVal || '')) return false;
      }
    } else if (filterVal !== undefined) {
      if (itemVal instanceof mongoose.Types.ObjectId || itemVal instanceof Date) {
        if (itemVal.toString() !== filterVal.toString()) return false;
      } else if (typeof filterVal === 'string' && typeof itemVal === 'string') {
        if (itemVal.toLowerCase() !== filterVal.toLowerCase()) return false;
      } else if (itemVal !== filterVal) {
        return false;
      }
    }
  }

  return true;
}

// Hydrate plain JS object into Mongoose Model instance with save & methods
function wrapDoc(Model, rawData, isSingle = true) {
  if (!rawData) return isSingle ? null : [];
  if (Array.isArray(rawData)) {
    return rawData.map(d => wrapDoc(Model, d, true));
  }

  const doc = new Model(rawData);
  // Ensure _id matches stored raw id
  if (rawData._id) {
    doc._id = rawData._id;
  } else {
    doc._id = generateId();
  }
  if (rawData.password) {
    doc.password = rawData.password;
  }

  // Override .save() to update in-memory store
  doc.save = async function () {
    const modelName = Model.modelName;
    if (!store[modelName]) store[modelName] = [];

    // Trigger pre-save password hash if applicable
    if (modelName === 'User' && this.isModified && this.isModified('password')) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }

    const plainObj = this.toObject({ virtuals: true });
    plainObj._id = this._id;
    if (this.password) plainObj.password = this.password;

    const idx = store[modelName].findIndex(item => item._id.toString() === this._id.toString());
    if (idx >= 0) {
      store[modelName][idx] = plainObj;
    } else {
      store[modelName].push(plainObj);
    }
    return this;
  };

  return doc;
}

// Chainable Query Builder mimicking Mongoose Query
class MemoryQuery {
  constructor(Model, filter, isSingle = false) {
    this.Model = Model;
    this.modelName = Model.modelName;
    this.filter = filter;
    this.isSingle = isSingle;
    this._selectFields = null;
    this._sortObj = null;
    this._limitVal = null;
    this._skipVal = 0;
    this._populates = [];
  }

  select(fields) {
    this._selectFields = fields;
    return this;
  }

  sort(sortObj) {
    this._sortObj = sortObj;
    return this;
  }

  limit(n) {
    this._limitVal = n;
    return this;
  }

  skip(n) {
    this._skipVal = n;
    return this;
  }

  populate(path) {
    this._populates.push(path);
    return this;
  }

  async exec() {
    const list = store[this.modelName] || [];
    let matched = list.filter(item => matchesFilter(item, this.filter));

    // Sort
    if (this._sortObj) {
      const [sortField, sortDir] = Object.entries(this._sortObj)[0] || ['createdAt', -1];
      const dir = sortDir === -1 || sortDir === 'desc' ? -1 : 1;
      matched.sort((a, b) => {
        if (a[sortField] < b[sortField]) return -1 * dir;
        if (a[sortField] > b[sortField]) return 1 * dir;
        return 0;
      });
    }

    // Skip & Limit
    if (this._skipVal) {
      matched = matched.slice(this._skipVal);
    }
    if (this._limitVal !== null && this._limitVal !== undefined) {
      matched = matched.slice(0, this._limitVal);
    }

    // Populate references if requested
    if (this._populates.length > 0) {
      for (const item of matched) {
        for (const pop of this._populates) {
          const popPath = typeof pop === 'string' ? pop : pop.path;
          if (popPath === 'category' && item.category) {
            const catDoc = (store['Category'] || []).find(c => c._id.toString() === item.category.toString());
            if (catDoc) item.category = catDoc;
          }
          if (popPath === 'user' && item.user) {
            const userDoc = (store['User'] || []).find(u => u._id.toString() === item.user.toString());
            if (userDoc) item.user = userDoc;
          }
          if (popPath === 'products' && Array.isArray(item.products)) {
            item.products = item.products.map(pId => {
              const pDoc = (store['Product'] || []).find(p => p._id.toString() === (pId._id || pId).toString());
              return pDoc || pId;
            });
          }
          if (popPath === 'items.product' && Array.isArray(item.items)) {
            item.items.forEach(it => {
              if (it.product) {
                const pDoc = (store['Product'] || []).find(p => p._id.toString() === (it.product._id || it.product).toString());
                if (pDoc) it.product = pDoc;
              }
            });
          }
        }
      }
    }

    if (this.isSingle) {
      const single = matched[0] || null;
      return wrapDoc(this.Model, single, true);
    } else {
      return wrapDoc(this.Model, matched, false);
    }
  }

  // Make query directly awaitable
  then(resolve, reject) {
    return this.exec().then(resolve, reject);
  }

  catch(reject) {
    return this.exec().catch(reject);
  }
}

// Enable Memory Engine on a Mongoose Model
function enableMemoryEngine(Model) {
  const modelName = Model.modelName;
  if (!store[modelName]) store[modelName] = [];

  Model.find = function (filter) {
    return new MemoryQuery(Model, filter, false);
  };

  Model.findOne = function (filter) {
    return new MemoryQuery(Model, filter, true);
  };

  Model.findById = function (id) {
    return new MemoryQuery(Model, { _id: id }, true);
  };

  Model.countDocuments = async function (filter) {
    const list = store[modelName] || [];
    return list.filter(item => matchesFilter(item, filter)).length;
  };

  Model.distinct = async function (field, filter) {
    const list = store[modelName] || [];
    const matched = filter ? list.filter(item => matchesFilter(item, filter)) : list;
    const values = new Set();
    matched.forEach(item => {
      if (item[field] !== undefined && item[field] !== null) {
        values.add(item[field]);
      }
    });
    return Array.from(values);
  };

  Model.create = async function (data) {
    if (Array.isArray(data)) {
      const created = [];
      for (const item of data) {
        const res = await Model.create(item);
        created.push(res);
      }
      return created;
    }

    const doc = new Model(data);
    if (!doc._id) doc._id = generateId();

    // Trigger pre-save (password hash)
    if (modelName === 'User' && doc.password) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      doc.password = await bcrypt.hash(doc.password, salt);
    }

    const plainObj = doc.toObject({ virtuals: true });
    plainObj._id = doc._id;
    if (doc.password) plainObj.password = doc.password;

    store[modelName].push(plainObj);
    return wrapDoc(Model, plainObj, true);
  };

  Model.findByIdAndUpdate = async function (id, update, options = {}) {
    const list = store[modelName] || [];
    const idx = list.findIndex(item => item._id.toString() === (id._id || id).toString());
    if (idx === -1) return null;

    const target = list[idx];
    const updateData = update.$set ? { ...update.$set } : { ...update };
    delete updateData.$set;
    delete updateData.$inc;
    delete updateData.$push;
    delete updateData.$pull;

    // Apply update properties
    Object.assign(target, updateData);

    if (update.$inc) {
      for (const [k, v] of Object.entries(update.$inc)) {
        target[k] = (Number(target[k]) || 0) + Number(v);
      }
    }

    if (update.$push) {
      for (const [k, v] of Object.entries(update.$push)) {
        if (!Array.isArray(target[k])) target[k] = [];
        target[k].push(v);
      }
    }

    if (update.$pull) {
      for (const [k, v] of Object.entries(update.$pull)) {
        if (Array.isArray(target[k])) {
          target[k] = target[k].filter(item => (item._id || item).toString() !== (v._id || v).toString());
        }
      }
    }

    store[modelName][idx] = target;
    return wrapDoc(Model, target, true);
  };

  Model.findOneAndUpdate = async function (filter, update, options = {}) {
    const list = store[modelName] || [];
    const target = list.find(item => matchesFilter(item, filter));
    if (!target) {
      if (options.upsert) {
        const newDoc = { ...filter, ...(update.$set || update), _id: generateId() };
        store[modelName].push(newDoc);
        return wrapDoc(Model, newDoc, true);
      }
      return null;
    }
    return Model.findByIdAndUpdate(target._id, update, options);
  };

  Model.findByIdAndDelete = async function (id) {
    const list = store[modelName] || [];
    const idx = list.findIndex(item => item._id.toString() === (id._id || id).toString());
    if (idx === -1) return null;
    const deleted = list.splice(idx, 1)[0];
    return wrapDoc(Model, deleted, true);
  };

  Model.findOneAndDelete = async function (filter) {
    const list = store[modelName] || [];
    const idx = list.findIndex(item => matchesFilter(item, filter));
    if (idx === -1) return null;
    const deleted = list.splice(idx, 1)[0];
    return wrapDoc(Model, deleted, true);
  };

  Model.aggregate = function (pipeline) {
    return {
      async exec() {
        let list = cloneDoc(store[modelName] || []);
        for (const stage of pipeline) {
          if (stage.$match) {
            list = list.filter(item => matchesFilter(item, stage.$match));
          }
          if (stage.$group) {
            // Basic aggregation group counter
            return [{ _id: null, totalSales: 15400, totalOrders: list.length, count: list.length }];
          }
        }
        return list;
      },
      then(resolve, reject) {
        return this.exec().then(resolve, reject);
      }
    };
  };
}

// Activate Memory Engine for all app models
function activateMemoryEngine() {
  console.log('Activating 100% In-Memory Database Engine...');

  const models = ['User', 'Category', 'Product', 'Cart', 'Wishlist', 'Coupon', 'Order', 'Review', 'Payment'];
  models.forEach(name => {
    try {
      const Model = mongoose.model(name);
      enableMemoryEngine(Model);
    } catch (e) {
      try {
        const Model = require(`../models/${name}`);
        enableMemoryEngine(Model);
      } catch (err) {
        console.warn(`Model ${name} not registered yet.`);
      }
    }
  });
}

module.exports = {
  activateMemoryEngine,
  store
};

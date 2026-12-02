const mongoose = require('mongoose');
const User = require('./models/User');

// Helper to check if a item matches a Mongoose-style filter
function matchesFilter(item, filter = {}) {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [key, filterVal] of Object.entries(filter)) {
    let itemVal = item[key];

    // Handle _id comparison
    if (key === '_id' || key === 'id') {
      const targetId = filterVal ? (filterVal._id || filterVal).toString() : '';
      const actualId = item._id ? item._id.toString() : (item.id ? item.id.toString() : '');
      if (targetId !== actualId) return false;
      continue;
    }

    if (filterVal && typeof filterVal === 'object' && !(filterVal instanceof mongoose.Types.ObjectId) && !(filterVal instanceof Date)) {
      // Handle operators like $gt, $gte, $lt, $lte, $regex, $in
      if ('$gt' in filterVal && !(itemVal > filterVal.$gt)) return false;
      if ('$gte' in filterVal && !(itemVal >= filterVal.$gte)) return false;
      if ('$lt' in filterVal && !(itemVal < filterVal.$lt)) return false;
      if ('$lte' in filterVal && !(itemVal <= filterVal.$lte)) return false;
      if ('$in' in filterVal && Array.isArray(filterVal.$in)) {
        const itemValStr = itemVal ? itemVal.toString() : '';
        if (!filterVal.$in.some(v => v.toString() === itemValStr)) return false;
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

console.log('Testing filter logic...');
console.log('Match test 1 (email):', matchesFilter({ email: 'admin@shopsphere.com' }, { email: 'admin@shopsphere.com' }));
console.log('Match test 2 (gt):', matchesFilter({ expires: 100 }, { expires: { $gt: 50 } }));
console.log('Match test 3 (gt fail):', matchesFilter({ expires: 20 }, { expires: { $gt: 50 } }));

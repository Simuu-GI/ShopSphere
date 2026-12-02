const Category = require('../models/Category');

// Get All Categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      count: categories.length,
      categories
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Category
exports.getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.status(200).json({
      success: true,
      category
    });
  } catch (error) {
    next(error);
  }
};

// Create Category (Admin Only)
exports.createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ success: false, message: 'Category already exists' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    let image = { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e', public_id: 'default' };
    if (req.file) {
      image = {
        url: req.file.path || req.file.url,
        public_id: req.file.filename || req.file.public_id || `category_${Date.now()}`
      };
    }

    const category = await Category.create({
      name,
      slug,
      description,
      image
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    next(error);
  }
};

// Update Category (Admin Only)
exports.updateCategory = async (req, res, next) => {
  try {
    let category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    const { name, description } = req.body;
    let slug = category.slug;

    if (name && name !== category.name) {
      slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }

    let image = category.image;
    if (req.file) {
      image = {
        url: req.file.path || req.file.url,
        public_id: req.file.filename || req.file.public_id || `category_${Date.now()}`
      };
    }

    category = await Category.findByIdAndUpdate(req.params.id, {
      name: name || category.name,
      slug,
      description: description || category.description,
      image
    }, { new: true, runValidators: true });

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    next(error);
  }
};

// Delete Category (Admin Only)
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

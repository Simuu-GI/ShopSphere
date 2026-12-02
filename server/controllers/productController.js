const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

// Get All Products (Filtered & Paginated)
exports.getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      brand,
      minPrice,
      maxPrice,
      rating,
      availability,
      discount,
      sort,
      page = 1,
      limit = 10
    } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) {
      // Find category ID if slug or name is passed
      const categoryObj = await Category.findOne({
        $or: [{ _id: category.match(/^[0-9a-fA-F]{24}$/) ? category : null }, { slug: category }, { name: category }]
      });
      if (categoryObj) {
        query.category = categoryObj._id;
      }
    }

    // Brand filter
    if (brand) {
      const brands = brand.split(',');
      query.brand = { $in: brands.map(b => new RegExp('^' + b.trim() + '$', 'i')) };
    }

    // Price filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    if (availability) {
      if (availability === 'in-stock') {
        query.stock = { $gt: 0 };
      } else if (availability === 'out-of-stock') {
        query.stock = { $lte: 0 };
      }
    }

    if (discount) {
      const discountValue = Number(discount);
      if (!Number.isNaN(discountValue)) {
        query.discount = { $gte: discountValue };
      }
    }

    // Sorting
    let sortBy = { createdAt: -1 }; // default newest
    if (sort) {
      if (sort === 'price-asc') sortBy = { price: 1 };
      else if (sort === 'price-desc') sortBy = { price: -1 };
      else if (sort === 'rating') sortBy = { rating: -1 };
      else if (sort === 'popular') sortBy = { reviewsCount: -1 };
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(query)
      .populate('category', 'name slug')
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    // Get all unique brands for filter options
    const allBrands = await Product.distinct('brand');

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      brands: allBrands,
      products
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Product & Related Products
exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product;

    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id).populate('category', 'name slug');
    }
    
    if (!product) {
      product = await Product.findOne({
        $or: [{ customId: id }, { _id: mongoose.Types.ObjectId.isValid(id) ? id : null }]
      }).populate('category', 'name slug');
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Get related products (same category, excluding current product)
    let related = [];
    if (product.category && product.category._id) {
      related = await Product.find({
        category: product.category._id,
        _id: { $ne: product._id }
      })
        .limit(4)
        .populate('category', 'name slug');
    }

    res.status(200).json({
      success: true,
      product,
      related
    });
  } catch (error) {
    next(error);
  }
};

// Create Product (Admin Only)
exports.createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      category,
      brand,
      price,
      discount,
      stock,
      specifications,
      isFeatured,
      isTrending,
      isBestSeller,
      isFlashSale
    } = req.body;

    // Check if category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        images.push({
          url: file.path || file.url,
          public_id: file.filename || file.public_id || `local_${Date.now()}`
        });
      });
    }

    // Handle mock image URLs or specifications if passed as strings
    let parsedSpecs = specifications;
    if (typeof specifications === 'string') {
      try {
        parsedSpecs = JSON.parse(specifications);
      } catch (err) {
        parsedSpecs = [];
      }
    }

    const product = await Product.create({
      name,
      description,
      category,
      brand,
      price: Number(price),
      discount: discount ? Number(discount) : 0,
      stock: Number(stock),
      images: images.length > 0 ? images : [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', public_id: 'default' }],
      specifications: parsedSpecs || [],
      isFeatured: isFeatured === 'true' || isFeatured === true,
      isTrending: isTrending === 'true' || isTrending === true,
      isBestSeller: isBestSeller === 'true' || isBestSeller === true,
      isFlashSale: isFlashSale === 'true' || isFlashSale === true
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// Update Product (Admin Only)
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const {
      name,
      description,
      category,
      brand,
      price,
      discount,
      stock,
      specifications,
      isFeatured,
      isTrending,
      isBestSeller,
      isFlashSale
    } = req.body;

    if (category) {
      const categoryExists = await Category.findById(category);
      if (!categoryExists) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
    }

    // Check if new images were uploaded
    let images = [...product.images];
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: file.path || file.url,
        public_id: file.filename || file.public_id || `local_${Date.now()}`
      }));
      // If client requests overwrite of images
      if (req.body.overwriteImages === 'true') {
        images = newImages;
      } else {
        images = [...images, ...newImages];
      }
    }

    let parsedSpecs = specifications;
    if (typeof specifications === 'string') {
      try {
        parsedSpecs = JSON.parse(specifications);
      } catch (err) {
        parsedSpecs = [];
      }
    }

    const updateFields = {
      name: name || product.name,
      description: description || product.description,
      category: category || product.category,
      brand: brand || product.brand,
      price: price ? Number(price) : product.price,
      discount: discount !== undefined ? Number(discount) : product.discount,
      stock: stock !== undefined ? Number(stock) : product.stock,
      images,
      specifications: parsedSpecs || product.specifications,
      isFeatured: isFeatured !== undefined ? (isFeatured === 'true' || isFeatured === true) : product.isFeatured,
      isTrending: isTrending !== undefined ? (isTrending === 'true' || isTrending === true) : product.isTrending,
      isBestSeller: isBestSeller !== undefined ? (isBestSeller === 'true' || isBestSeller === true) : product.isBestSeller,
      isFlashSale: isFlashSale !== undefined ? (isFlashSale === 'true' || isFlashSale === true) : product.isFlashSale
    };

    product = await Product.findByIdAndUpdate(req.params.id, updateFields, {
      new: true,
      runValidators: true
    }).populate('category', 'name slug');

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// Delete Product (Admin Only)
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Autocomplete / Search Suggestions
exports.getSearchSuggestions = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(200).json({ success: true, suggestions: [] });
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } }
      ]
    })
      .select('name brand category')
      .limit(6)
      .populate('category', 'name slug');

    const suggestions = products.map(p => ({
      id: p._id,
      name: p.name,
      brand: p.brand,
      category: p.category ? p.category.name : ''
    }));

    res.status(200).json({
      success: true,
      suggestions
    });
  } catch (error) {
    next(error);
  }
};

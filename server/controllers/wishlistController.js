const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

// Get User Wishlist
exports.getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [] });
    }
    res.status(200).json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

// Toggle Product in Wishlist
exports.toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [] });
    }

    const isWishlisted = wishlist.products.includes(productId);

    if (isWishlisted) {
      // Remove
      wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
    } else {
      // Add
      wishlist.products.push(productId);
    }

    await wishlist.save();
    const populatedWishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');

    res.status(200).json({
      success: true,
      message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      wishlist: populatedWishlist
    });
  } catch (error) {
    next(error);
  }
};

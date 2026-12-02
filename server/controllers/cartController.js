const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get User Cart
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }
    res.status(200).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

// Add Item to Cart
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items left in stock` });
    }

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      // Item already in cart, update quantity
      const newQty = cart.items[itemIndex].quantity + Number(quantity);
      if (product.stock < newQty) {
        return res.status(400).json({ success: false, message: `Cannot exceed available stock of ${product.stock}` });
      }
      cart.items[itemIndex].quantity = newQty;
    } else {
      // Add new item
      cart.items.push({ product: productId, quantity: Number(quantity), savedForLater: false });
    }

    await cart.save();
    // Return cart populated
    const populatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item added to cart successfully',
      cart: populatedCart
    });
  } catch (error) {
    next(error);
  }
};

// Update Item Quantity
exports.updateCartItemQuantity = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (Number(quantity) < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items left in stock` });
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    cart.items[itemIndex].quantity = Number(quantity);
    await cart.save();

    const populatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Remove Item from Cart
exports.removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();

    const populatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.status(200).json({ success: true, message: 'Item removed from cart', cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Toggle Save For Later
exports.toggleSaveForLater = async (req, res, next) => {
  try {
    const { productId } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    cart.items[itemIndex].savedForLater = !cart.items[itemIndex].savedForLater;
    await cart.save();

    const populatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const stripe = require('stripe');
const Razorpay = require('razorpay');

// Init gateways with mock check
let stripeClient = null;
if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'sk_test_mock') {
  stripeClient = stripe(process.env.STRIPE_SECRET_KEY);
}

let razorpayClient = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== 'rzp_test_mock') {
  razorpayClient = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// Create New Order / Payment Session
exports.createOrder = async (req, res, next) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod,
      couponCode,
      discountAmount = 0
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    // Verify stock availability
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product ${item.name} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for product: ${product.name}` });
      }
    }

    // Calculations
    const itemsPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const taxPrice = Number((itemsPrice * 0.18).toFixed(2)); // 18% tax
    const shippingPrice = itemsPrice > 50 ? 0 : 10; // Free shipping above $50
    const totalPrice = Number((itemsPrice + taxPrice + shippingPrice - discountAmount).toFixed(2));

    // Create order shell in DB
    const orderData = {
      user: req.user.id,
      items,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      couponUsed: couponCode ? { code: couponCode, discountAmount } : undefined,
      paymentInfo: {
        status: paymentMethod === 'COD' ? 'Pending' : 'Pending'
      }
    };

    const order = await Order.create(orderData);

    // COD Checkout
    if (paymentMethod === 'COD') {
      // Reduce stock immediately
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
      }
      // Clear Cart
      await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });

      return res.status(201).json({
        success: true,
        message: 'Order placed successfully (Cash on Delivery)',
        order
      });
    }

    // Stripe checkout
    if (paymentMethod === 'Stripe') {
      if (!stripeClient) {
        // Mock Stripe checkout
        order.paymentInfo = {
          id: `mock_stripe_session_${Date.now()}`,
          status: 'Pending'
        };
        await order.save();

        return res.status(200).json({
          success: true,
          mode: 'mock',
          clientSecret: 'mock_secret_123',
          orderId: order._id,
          message: 'Stripe keys not set. Simulating checkout.'
        });
      }

      // Real Stripe session
      const lineItems = items.map(item => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
            images: [item.image]
          },
          unit_amount: Math.round(item.price * 100) // in cents
        },
        quantity: item.quantity
      }));

      // Add tax and shipping as line items
      if (shippingPrice > 0) {
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: { name: 'Shipping Fee' },
            unit_amount: Math.round(shippingPrice * 100)
          },
          quantity: 1
        });
      }
      if (taxPrice > 0) {
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: { name: 'Estimated Tax (18%)' },
            unit_amount: Math.round(taxPrice * 100)
          },
          quantity: 1
        });
      }

      const session = await stripeClient.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: lineItems,
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/order-success?orderId=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/cart`,
        client_reference_id: order._id.toString()
      });

      order.paymentInfo = {
        id: session.id,
        status: 'Pending'
      };
      await order.save();

      return res.status(200).json({
        success: true,
        mode: 'live',
        url: session.url,
        orderId: order._id
      });
    }

    // Razorpay checkout
    if (paymentMethod === 'Razorpay') {
      if (!razorpayClient) {
        // Mock Razorpay Order
        const mockOrderId = `mock_rzp_order_${Date.now()}`;
        order.paymentInfo = {
          id: mockOrderId,
          status: 'Pending'
        };
        await order.save();

        return res.status(200).json({
          success: true,
          mode: 'mock',
          orderId: order._id,
          razorpayOrderId: mockOrderId,
          amount: totalPrice * 100,
          currency: 'INR'
        });
      }

      // Real Razorpay Order
      const rzpOptions = {
        amount: Math.round(totalPrice * 80 * 100), // convert to INR paise roughly
        currency: 'INR',
        receipt: order._id.toString(),
        payment_capture: 1
      };

      const rzpOrder = await razorpayClient.orders.create(rzpOptions);

      order.paymentInfo = {
        id: rzpOrder.id,
        status: 'Pending'
      };
      await order.save();

      return res.status(200).json({
        success: true,
        mode: 'live',
        orderId: order._id,
        razorpayOrderId: rzpOrder.id,
        amount: rzpOrder.amount,
        currency: 'INR'
      });
    }

    return res.status(400).json({ success: false, message: 'Invalid payment method' });
  } catch (error) {
    next(error);
  }
};

// Verify Gateway Payment & Complete Order
exports.verifyPayment = async (req, res, next) => {
  try {
    const { orderId, transactionId, status } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (status === 'success' || status === 'succeeded') {
      order.paymentInfo.status = 'Succeeded';
      order.paymentInfo.transactionId = transactionId || `tx_${Date.now()}`;
      order.paidAt = Date.now();
      await order.save();

      // Reduce stock
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
      }

      // Clear Cart
      await Cart.findOneAndUpdate({ user: order.user }, { items: [] });

      res.status(200).json({ success: true, message: 'Payment verified and order completed!', order });
    } else {
      order.paymentInfo.status = 'Failed';
      await order.save();
      res.status(400).json({ success: false, message: 'Payment failed' });
    }
  } catch (error) {
    next(error);
  }
};

// Get Logged-in User's Orders
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

// Get Single Order Details
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('items.product', 'brand');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Verify ownership
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// Cancel Order (User)
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this order' });
    }

    if (order.orderStatus !== 'Processing') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel order. It has already been shipped or completed.'
      });
    }

    order.orderStatus = 'Cancelled';
    order.trackingStatus = 'Cancelled';
    order.cancelledAt = Date.now();
    await order.save();

    // Restore stocks if payments succeeded or COD
    if (order.paymentInfo.status === 'Succeeded' || order.paymentMethod === 'COD') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
      }
    }

    res.status(200).json({ success: true, message: 'Order cancelled successfully', order });
  } catch (error) {
    next(error);
  }
};

// Admin: Get All Orders
exports.getAdminOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

// Admin: Update Order Status & Delivery Status
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus, trackingStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.orderStatus === 'Delivered') {
      return res.status(400).json({ success: false, message: 'Order has already been delivered' });
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
      if (orderStatus === 'Delivered') {
        order.deliveredAt = Date.now();
        order.trackingStatus = 'Delivered';
      }
    }

    if (trackingStatus) {
      order.trackingStatus = trackingStatus;
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

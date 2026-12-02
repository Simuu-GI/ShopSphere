const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    zipCode: { type: String, required: true },
    phoneNumber: { type: String, required: true }
  },
  paymentMethod: {
    type: String,
    enum: ['Stripe', 'Razorpay', 'COD'],
    required: true
  },
  paymentInfo: {
    id: { type: String }, // gateway session/order/payment intent id
    status: { type: String, default: 'Pending' }, // Pending, Succeeded, Failed
    transactionId: { type: String } // actual gateway reference id
  },
  itemsPrice: { type: Number, required: true, default: 0.0 },
  taxPrice: { type: Number, required: true, default: 0.0 },
  shippingPrice: { type: Number, required: true, default: 0.0 },
  totalPrice: { type: Number, required: true, default: 0.0 },
  couponUsed: {
    code: { type: String },
    discountAmount: { type: Number, default: 0.0 }
  },
  orderStatus: {
    type: String,
    enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Processing'
  },
  trackingStatus: {
    type: String,
    enum: ['Order Placed', 'Shipped', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Order Placed'
  },
  paidAt: Date,
  deliveredAt: Date,
  cancelledAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

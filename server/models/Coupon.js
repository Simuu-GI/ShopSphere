const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Please enter a coupon code'],
    unique: true,
    trim: true,
    uppercase: true
  },
  discountPercentage: {
    type: Number,
    required: [true, 'Please specify discount percentage'],
    min: [1, 'Discount percentage must be at least 1%'],
    max: [100, 'Discount percentage cannot exceed 100%']
  },
  expiryDate: {
    type: Date,
    required: [true, 'Please enter expiry date']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  minOrderAmount: {
    type: Number,
    default: 0
  },
  maxDiscountAmount: {
    type: Number,
    required: [true, 'Please specify maximum discount cap']
  }
}, { timestamps: true });

// Check if coupon is expired
couponSchema.methods.isExpired = function () {
  return Date.now() > this.expiryDate;
};

module.exports = mongoose.model('Coupon', couponSchema);

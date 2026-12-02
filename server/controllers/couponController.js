const Coupon = require('../models/Coupon');

// Validate Coupon (Client Checkout validation)
exports.validateCoupon = async (req, res, next) => {
  try {
    const { code, amount } = req.query;
    if (!code) {
      return res.status(400).json({ success: false, message: 'Please provide coupon code' });
    }

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid or inactive coupon code' });
    }

    if (coupon.isExpired()) {
      return res.status(400).json({ success: false, message: 'Coupon has expired' });
    }

    if (Number(amount) < coupon.minOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount of $${coupon.minOrderAmount} is required for this coupon`
      });
    }

    // Calculate discount
    let discountAmount = Number((Number(amount) * (coupon.discountPercentage / 100)).toFixed(2));
    if (discountAmount > coupon.maxDiscountAmount) {
      discountAmount = coupon.maxDiscountAmount;
    }

    res.status(200).json({
      success: true,
      message: 'Coupon applied successfully!',
      coupon: {
        code: coupon.code,
        discountPercentage: coupon.discountPercentage,
        discountAmount
      }
    });
  } catch (error) {
    next(error);
  }
};

// Create Coupon (Admin Only)
exports.createCoupon = async (req, res, next) => {
  try {
    const { code, discountPercentage, expiryDate, minOrderAmount, maxDiscountAmount } = req.body;

    const existingCoupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (existingCoupon) {
      return res.status(400).json({ success: false, message: 'Coupon code already exists' });
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountPercentage: Number(discountPercentage),
      expiryDate,
      minOrderAmount: minOrderAmount ? Number(minOrderAmount) : 0,
      maxDiscountAmount: Number(maxDiscountAmount)
    });

    res.status(201).json({
      success: true,
      message: 'Coupon created successfully',
      coupon
    });
  } catch (error) {
    next(error);
  }
};

// Get All Coupons (Admin Only)
exports.getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: coupons.length, coupons });
  } catch (error) {
    next(error);
  }
};

// Delete Coupon (Admin Only)
exports.deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }
    await Coupon.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Coupon deleted successfully' });
  } catch (error) {
    next(error);
  }
};

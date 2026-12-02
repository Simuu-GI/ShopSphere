const express = require('express');
const router = express.Router();
const couponController = require('../controllers/couponController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.get('/validate', protect, couponController.validateCoupon);

// Admin Coupon Routes
router.post('/', protect, admin, couponController.createCoupon);
router.get('/', protect, admin, couponController.getCoupons);
router.delete('/:id', protect, admin, couponController.deleteCoupon);

module.exports = router;

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.use(protect); // All order routes require login

router.post('/create', orderController.createOrder);
router.post('/verify-payment', orderController.verifyPayment);
router.get('/my-orders', orderController.getMyOrders);
router.get('/:id', orderController.getOrderById);
router.put('/:id/cancel', orderController.cancelOrder);

// Admin Order Routes
router.get('/admin/all', admin, orderController.getAdminOrders);
router.put('/admin/:id/status', admin, orderController.updateOrderStatus);

module.exports = router;

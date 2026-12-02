const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect); // All cart routes require auth

router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.put('/update', cartController.updateCartItemQuantity);
router.post('/save-for-later', cartController.toggleSaveForLater);
router.delete('/remove/:productId', cartController.removeFromCart);

module.exports = router;

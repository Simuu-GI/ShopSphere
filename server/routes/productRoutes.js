const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { upload, uploadToCloudinary } = require('../config/cloudinary');
const { productValidator } = require('../validators/productValidator');

// Public Product Routes
router.get('/', productController.getProducts);
router.get('/suggestions', productController.getSearchSuggestions);
router.get('/:id', productController.getProductById);

// Admin Product Routes (Protected)
router.post(
  '/',
  protect,
  admin,
  upload.array('images', 5),
  uploadToCloudinary,
  productValidator,
  productController.createProduct
);

router.put(
  '/:id',
  protect,
  admin,
  upload.array('images', 5),
  uploadToCloudinary,
  productController.updateProduct
);

router.delete('/:id', protect, admin, productController.deleteProduct);

module.exports = router;

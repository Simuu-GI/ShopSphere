const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { upload, uploadToCloudinary } = require('../config/cloudinary');

router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategoryById);

// Admin Category Routes
router.post(
  '/',
  protect,
  admin,
  upload.single('image'),
  uploadToCloudinary,
  categoryController.createCategory
);

router.put(
  '/:id',
  protect,
  admin,
  upload.single('image'),
  uploadToCloudinary,
  categoryController.updateCategory
);

router.delete('/:id', protect, admin, categoryController.deleteCategory);

module.exports = router;

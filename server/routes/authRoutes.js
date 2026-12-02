const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const { upload, uploadToCloudinary } = require('../config/cloudinary');
const { registerValidator, loginValidator, passwordResetValidator } = require('../validators/authValidator');
const { authLimiter } = require('../middlewares/rateLimiter');

router.post('/register', authLimiter, registerValidator, authController.register);
router.post('/verify-email', authController.verifyEmail);
router.post('/login', authLimiter, loginValidator, authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', authLimiter, authController.forgotPassword);
router.post('/reset-password/:token', authLimiter, passwordResetValidator, authController.resetPassword);

router.get('/me', protect, authController.getMe);
router.put('/profile', protect, upload.single('profilePicture'), uploadToCloudinary, authController.updateProfile);
router.put('/change-password', protect, authController.changePassword);

module.exports = router;

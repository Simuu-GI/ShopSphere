const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const sendEmail = require('../utils/sendEmail');

// Helper to generate JWT tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });
  const refreshToken = jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });
  return { accessToken, refreshToken };
};

// Send cookies helper
const sendCookies = (res, accessToken, refreshToken) => {
  const isProduction = process.env.NODE_ENV === 'production';
  
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

// Register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    const user = await User.create({
      name,
      email,
      password,
      verificationCode: otp,
      verificationCodeExpires: otpExpiry
    });

    // Initialize blank Cart and Wishlist
    await Cart.create({ user: user._id, items: [] });
    await Wishlist.create({ user: user._id, products: [] });

    // Send OTP email
    try {
      await sendEmail({
        email: user.email,
        subject: 'Email Verification - ShopSphere',
        message: `Welcome to ShopSphere! Your 6-digit email verification OTP code is: ${otp}. It will expire in 10 minutes.`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 28px; background-color: #0B0B0C; color: #FFFFFF; border: 1px solid #27272A; border-radius: 16px; max-width: 600px;">
            <h2 style="color: #FFFFFF; text-align: center; letter-spacing: -0.5px; margin-bottom: 24px;">✦ ShopSphere Midnight VIP</h2>
            <p style="color: #A1A1AA;">Hi ${user.name},</p>
            <p style="color: #A1A1AA;">Thank you for registering on ShopSphere. Please use the following One-Time Password (OTP) to verify your email address:</p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #0B0B0C; background-color: #FFFFFF; padding: 12px 24px; border-radius: 8px;">${otp}</span>
            </div>
            <p style="color: #71717A; font-size: 13px;">This code will expire in 10 minutes. If you did not request this code, please ignore this email.</p>
          </div>
        `
      });
    } catch (err) {
      console.error(`Error sending email to ${user.email}: ${err.message}`);
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful! Please check your email for the verification code.'
    });
  } catch (error) {
    next(error);
  }
};

// Verify Email
exports.verifyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({
      email,
      verificationCode: otp,
      verificationCodeExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP code' });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();

    const { accessToken, refreshToken } = generateTokens(user._id);
    user.refreshToken = refreshToken;
    await user.save();

    sendCookies(res, accessToken, refreshToken);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully!',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    next(error);
  }
};

// Login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (!user.isVerified) {
      // Re-trigger OTP if email not verified
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      user.verificationCode = otp;
      user.verificationCodeExpires = Date.now() + 10 * 60 * 1000;
      await user.save();

      try {
        await sendEmail({
          email: user.email,
          subject: 'Email Verification Required - ShopSphere',
          message: `Your verification OTP is: ${otp}. It will expire in 10 minutes.`,
        });
      } catch (err) {
        console.error(`Error sending verification email: ${err.message}`);
      }

      return res.status(403).json({
        success: false,
        isVerified: false,
        message: 'Please verify your email before logging in. A new code has been sent.'
      });
    }

    const { accessToken, refreshToken } = generateTokens(user._id);
    user.refreshToken = refreshToken;
    await user.save();

    sendCookies(res, accessToken, refreshToken);

    res.status(200).json({
      success: true,
      message: 'Login successful!',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    next(error);
  }
};

// Refresh Token
exports.refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken || req.headers['x-refresh-token'];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Refresh token not found' });
    }

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== token) {
      return res.status(401).json({ success: false, message: 'Invalid refresh token' });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user._id);
    user.refreshToken = newRefreshToken;
    await user.save();

    sendCookies(res, accessToken, newRefreshToken);

    res.status(200).json({ success: true, message: 'Token refreshed successfully' });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid or expired refresh token' });
  }
};

// Logout
exports.logout = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken || req.headers['x-refresh-token'];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
      await User.findByIdAndUpdate(decoded.id, { refreshToken: null });
    }
  } catch (err) {
    // Ignore verification fail, proceed to clear cookies
  }

  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

// Forgot Password
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: 'No user registered with this email address' });
    }

    // Generate crypto reset token
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    try {
      await sendEmail({
        email: user.email,
        subject: 'Password Reset Request - ShopSphere',
        message: `You requested a password reset. Please click the link to reset your password: ${resetUrl}. This link will expire in 30 minutes.`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 28px; background-color: #0B0B0C; color: #FFFFFF; border: 1px solid #27272A; border-radius: 16px; max-width: 600px;">
            <h2 style="color: #FFFFFF; text-align: center; letter-spacing: -0.5px; margin-bottom: 24px;">✦ Reset Your Password</h2>
            <p style="color: #A1A1AA;">Hi ${user.name},</p>
            <p style="color: #A1A1AA;">You are receiving this email because you (or someone else) requested to reset your password. Please click the button below to reset your password:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background-color: #FFFFFF; color: #0B0B0C; padding: 14px 28px; text-decoration: none; border-radius: 9999px; font-weight: bold; display: inline-block;">Reset Password</a>
            </div>
            <p style="color: #71717A; font-size: 13px;">This link will expire in 30 minutes. If you did not request a password reset, please ignore this email.</p>
          </div>
        `
      });

      res.status(200).json({ success: true, message: 'Password reset link sent to your email address' });
    } catch (err) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();
      return res.status(500).json({ success: false, message: 'Email could not be sent' });
    }
  } catch (error) {
    next(error);
  }
};

// Reset Password
exports.resetPassword = async (req, res, next) => {
  try {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
    }

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({ success: true, message: 'Password reset successfully!' });
  } catch (error) {
    next(error);
  }
};

// Get Me
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// Change Password
exports.changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select('+password');
    const isMatch = await user.comparePassword(oldPassword);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Incorrect old password' });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

// Update Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    const user = await User.findById(req.user.id);

    if (name) user.name = name;

    // Handle profile image upload if file is provided
    if (req.file) {
      // Cloudinary upload setup check
      if (req.file.path) {
        user.profilePicture = {
          url: req.file.path,
          public_id: req.file.filename || req.file.public_id
        };
      }
    }

    await user.save();
    res.status(200).json({ success: true, message: 'Profile updated successfully', user });
  } catch (error) {
    next(error);
  }
};

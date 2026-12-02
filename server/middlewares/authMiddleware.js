const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token = req.cookies.accessToken;

  // Fallback to Bearer token in headers
  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    // If no access token, try refreshing automatically using refresh token
    const refreshToken = req.cookies.refreshToken || req.headers['x-refresh-token'];
    if (refreshToken) {
      try {
        const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(decodedRefresh.id);

        if (user && user.refreshToken === refreshToken) {
          // Generate new access token
          const newAccessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '15m'
          });

          // Set cookie
          res.cookie('accessToken', newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 15 * 60 * 1000 // 15 mins
          });

          req.user = user;
          return next();
        }
      } catch (refreshErr) {
        // Fall through to error
      }
    }

    return res.status(401).json({ success: false, message: 'Not authorized, login required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      // Access token expired, attempt refresh
      const refreshToken = req.cookies.refreshToken || req.headers['x-refresh-token'];
      if (refreshToken) {
        try {
          const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
          const user = await User.findById(decodedRefresh.id);

          if (user && user.refreshToken === refreshToken) {
            const newAccessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
              expiresIn: process.env.JWT_EXPIRES_IN || '15m'
            });

            res.cookie('accessToken', newAccessToken, {
              httpOnly: true,
              secure: process.env.NODE_ENV === 'production',
              sameSite: 'strict',
              maxAge: 15 * 60 * 1000
            });

            req.user = user;
            return next();
          }
        } catch (refreshErr) {
          // Refresh token failed too
        }
      }
    }

    return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Access denied, admin role required' });
  }
};

module.exports = { protect, admin };

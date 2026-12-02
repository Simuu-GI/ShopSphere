const { check, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(err => err.msg).join(', ');
    return res.status(400).json({ success: false, message: messages });
  }
  next();
};

const registerValidator = [
  check('name', 'Name is required').notEmpty().trim(),
  check('email', 'Please include a valid email').isEmail().normalizeEmail(),
  check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  validate
];

const loginValidator = [
  check('email', 'Please include a valid email').isEmail().normalizeEmail(),
  check('password', 'Password is required').notEmpty(),
  validate
];

const passwordResetValidator = [
  check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  validate
];

module.exports = { registerValidator, loginValidator, passwordResetValidator };

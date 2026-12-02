const { check, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }
  next();
};

const productValidator = [
  check('name', 'Product name is required').notEmpty().trim(),
  check('description', 'Product description is required').notEmpty(),
  check('category', 'Category ID is required').isMongoId().withMessage('Invalid Category ID format'),
  check('brand', 'Brand is required').notEmpty().trim(),
  check('price', 'Price is required and must be a positive number').isFloat({ min: 0 }),
  check('discount', 'Discount must be between 0 and 100').optional().isFloat({ min: 0, max: 100 }),
  check('stock', 'Stock is required and must be a non-negative integer').isInt({ min: 0 }),
  validate
];

module.exports = { productValidator };

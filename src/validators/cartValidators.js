const { body, param } = require('express-validator');

const addCartItemValidator = [
  body('productId')
    .notEmpty()
    .withMessage('productId is required')
    .isInt({ min: 1 })
    .withMessage('productId must be a positive integer'),

  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
];

const updateCartItemValidator = [
  param('itemId')
    .isInt({ min: 1 })
    .withMessage('Cart item ID must be a positive integer'),

  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
];

const cartItemIdValidator = [
  param('itemId')
    .isInt({ min: 1 })
    .withMessage('Cart item ID must be a positive integer'),
];

module.exports = {
  addCartItemValidator,
  updateCartItemValidator,
  cartItemIdValidator,
};
const { body, param } = require('express-validator');

const productIdValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Product ID must be a positive integer'),
];

const createProductValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2 })
    .withMessage('Product name must be at least 2 characters long'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),

  body('stock')
    .notEmpty()
    .withMessage('Stock is required')
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer greater than or equal to 0'),

  body('on_sale')
    .optional()
    .isBoolean()
    .withMessage('on_sale must be true or false'),

  body('image_url')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage('image_url must be a valid URL'),
];

const updateProductValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('Product name must be at least 2 characters long'),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer greater than or equal to 0'),

  body('on_sale')
    .optional()
    .isBoolean()
    .withMessage('on_sale must be true or false'),

  body('image_url')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage('image_url must be a valid URL'),
];

module.exports = {
  productIdValidator,
  createProductValidator,
  updateProductValidator,
};
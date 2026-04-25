const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  checkoutCart,
} = require('../controllers/cartController');

const validateRequest = require('../middleware/validationMiddleware');
const {
  addCartItemValidator,
  updateCartItemValidator,
  cartItemIdValidator,
} = require('../validators/cartValidators');

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Get the logged-in user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/', authMiddleware, getCart);

/**
 * @swagger
 * /api/cart/items:
 *   post:
 *     summary: Add an item to the logged-in user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Item added to cart
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found
 */
router.post(
  '/items',
  authMiddleware,
  addCartItemValidator,
  validateRequest,
  addItemToCart
);


router.put(
  '/items/:itemId',
  authMiddleware,
  updateCartItemValidator,
  validateRequest,
  updateCartItem
);
router.delete(
  '/items/:itemId',
  authMiddleware,
  cartItemIdValidator,
  validateRequest,
  removeCartItem
);
router.delete('/', authMiddleware, clearCart);

/**
 * @swagger
 * /api/cart/checkout:
 *   post:
 *     summary: Checkout the logged-in user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Checkout successful
 *       400:
 *         description: Cart is empty or stock issue
 *       401:
 *         description: Unauthorized
 */
router.post('/checkout', authMiddleware, checkoutCart);

module.exports = router;
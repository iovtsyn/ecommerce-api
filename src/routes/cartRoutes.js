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

router.get('/', authMiddleware, getCart);
router.post('/items', authMiddleware, addItemToCart);
router.put('/items/:itemId', authMiddleware, updateCartItem);
router.delete('/items/:itemId', authMiddleware, removeCartItem);
router.delete('/', authMiddleware, clearCart);
router.post('/checkout', authMiddleware, checkoutCart);

module.exports = router;
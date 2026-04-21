const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getOrders,
  getOrderById,
  updateOrderById,
  deleteOrderById,
} = require('../controllers/orderController');

router.get('/', authMiddleware, getOrders);
router.get('/:id', authMiddleware, getOrderById);
router.put('/:id', authMiddleware, updateOrderById);
router.delete('/:id', authMiddleware, deleteOrderById);

module.exports = router;
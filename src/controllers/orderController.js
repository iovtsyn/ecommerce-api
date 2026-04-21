const pool = require('../config/db');

const getOrders = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE user_id = $1
      ORDER BY created_at DESC
      `,
      [req.user.id]
    );

    return res.status(200).json(result.rows);
  } catch (error) {
    console.error('Get orders error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching orders',
      error: error.message,
    });
  }
};

const getOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const orderResult = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE id = $1 AND user_id = $2
      `,
      [id, req.user.id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    const itemsResult = await pool.query(
      `
      SELECT *
      FROM order_items
      WHERE order_id = $1
      ORDER BY id ASC
      `,
      [id]
    );

    return res.status(200).json({
      order: orderResult.rows[0],
      items: itemsResult.rows,
    });
  } catch (error) {
    console.error('Get order by id error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching order',
      error: error.message,
    });
  }
};

const updateOrderById = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    if (!status) {
      return res.status(400).json({
        message: 'Status is required',
      });
    }

    const existingOrderResult = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE id = $1 AND user_id = $2
      `,
      [id, req.user.id]
    );

    if (existingOrderResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    const updatedOrderResult = await pool.query(
      `
      UPDATE orders
      SET status = $1
      WHERE id = $2 AND user_id = $3
      RETURNING *
      `,
      [status, id, req.user.id]
    );

    return res.status(200).json({
      message: 'Order updated successfully',
      order: updatedOrderResult.rows[0],
    });
  } catch (error) {
    console.error('Update order error:', error.message);
    return res.status(500).json({
      message: 'Server error while updating order',
      error: error.message,
    });
  }
};

const deleteOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedOrderResult = await pool.query(
      `
      DELETE FROM orders
      WHERE id = $1 AND user_id = $2
      RETURNING *
      `,
      [id, req.user.id]
    );

    if (deletedOrderResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    return res.status(200).json({
      message: 'Order deleted successfully',
      order: deletedOrderResult.rows[0],
    });
  } catch (error) {
    console.error('Delete order error:', error.message);
    return res.status(500).json({
      message: 'Server error while deleting order',
      error: error.message,
    });
  }
};

module.exports = {
  getOrders,
  getOrderById,
  updateOrderById,
  deleteOrderById,
};
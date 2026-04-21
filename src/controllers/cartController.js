const pool = require('../config/db');

const getCart = async (req, res) => {
  try {
    const cartResult = await pool.query(
      'SELECT id, user_id, created_at FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cart = cartResult.rows[0];

    const itemsResult = await pool.query(
      `
      SELECT
        cart_items.id,
        cart_items.product_id,
        cart_items.quantity,
        products.name,
        products.description,
        products.price,
        products.stock,
        products.on_sale,
        products.image_url
      FROM cart_items
      JOIN products ON cart_items.product_id = products.id
      WHERE cart_items.cart_id = $1
      ORDER BY cart_items.id ASC
      `,
      [cart.id]
    );

    const total = itemsResult.rows.reduce((sum, item) => {
      return sum + Number(item.price) * item.quantity;
    }, 0);

    return res.status(200).json({
      cart,
      items: itemsResult.rows,
      total: total.toFixed(2),
    });
  } catch (error) {
    console.error('Get cart error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching cart',
      error: error.message,
    });
  }
};

const addItemToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    if (!productId || !quantity) {
      return res.status(400).json({
        message: 'productId and quantity are required',
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        message: 'Quantity must be greater than 0',
      });
    }

    const cartResult = await pool.query(
      'SELECT id FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cartId = cartResult.rows[0].id;

    const productResult = await pool.query(
      'SELECT id, name, stock FROM products WHERE id = $1',
      [productId]
    );

    if (productResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const product = productResult.rows[0];

    const existingCartItemResult = await pool.query(
      'SELECT id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2',
      [cartId, productId]
    );

    if (existingCartItemResult.rows.length > 0) {
      const existingItem = existingCartItemResult.rows[0];
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > product.stock) {
        return res.status(400).json({
          message: 'Requested quantity exceeds available stock',
        });
      }

      const updatedItemResult = await pool.query(
        `
        UPDATE cart_items
        SET quantity = $1
        WHERE id = $2
        RETURNING *
        `,
        [newQuantity, existingItem.id]
      );

      return res.status(200).json({
        message: 'Cart item quantity updated',
        item: updatedItemResult.rows[0],
      });
    }

    if (quantity > product.stock) {
      return res.status(400).json({
        message: 'Requested quantity exceeds available stock',
      });
    }

    const newItemResult = await pool.query(
      `
      INSERT INTO cart_items (cart_id, product_id, quantity)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [cartId, productId, quantity]
    );

    return res.status(201).json({
      message: 'Item added to cart',
      item: newItemResult.rows[0],
    });
  } catch (error) {
    console.error('Add item to cart error:', error.message);
    return res.status(500).json({
      message: 'Server error while adding item to cart',
      error: error.message,
    });
  }
};

const updateCartItem = async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  try {
    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: 'Quantity must be greater than 0',
      });
    }

    const cartResult = await pool.query(
      'SELECT id FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cartId = cartResult.rows[0].id;

    const itemResult = await pool.query(
      `
      SELECT cart_items.id, cart_items.product_id, products.stock
      FROM cart_items
      JOIN products ON cart_items.product_id = products.id
      WHERE cart_items.id = $1 AND cart_items.cart_id = $2
      `,
      [itemId, cartId]
    );

    if (itemResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart item not found',
      });
    }

    const item = itemResult.rows[0];

    if (quantity > item.stock) {
      return res.status(400).json({
        message: 'Requested quantity exceeds available stock',
      });
    }

    const updatedItemResult = await pool.query(
      `
      UPDATE cart_items
      SET quantity = $1
      WHERE id = $2
      RETURNING *
      `,
      [quantity, itemId]
    );

    return res.status(200).json({
      message: 'Cart item updated successfully',
      item: updatedItemResult.rows[0],
    });
  } catch (error) {
    console.error('Update cart item error:', error.message);
    return res.status(500).json({
      message: 'Server error while updating cart item',
      error: error.message,
    });
  }
};

const removeCartItem = async (req, res) => {
  const { itemId } = req.params;

  try {
    const cartResult = await pool.query(
      'SELECT id FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cartId = cartResult.rows[0].id;

    const deletedItemResult = await pool.query(
      `
      DELETE FROM cart_items
      WHERE id = $1 AND cart_id = $2
      RETURNING *
      `,
      [itemId, cartId]
    );

    if (deletedItemResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart item not found',
      });
    }

    return res.status(200).json({
      message: 'Cart item removed successfully',
      item: deletedItemResult.rows[0],
    });
  } catch (error) {
    console.error('Remove cart item error:', error.message);
    return res.status(500).json({
      message: 'Server error while removing cart item',
      error: error.message,
    });
  }
};

const clearCart = async (req, res) => {
  try {
    const cartResult = await pool.query(
      'SELECT id FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cartId = cartResult.rows[0].id;

    await pool.query(
      'DELETE FROM cart_items WHERE cart_id = $1',
      [cartId]
    );

    return res.status(200).json({
      message: 'Cart cleared successfully',
    });
  } catch (error) {
    console.error('Clear cart error:', error.message);
    return res.status(500).json({
      message: 'Server error while clearing cart',
      error: error.message,
    });
  }
};


const checkoutCart = async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const cartResult = await client.query(
      'SELECT id FROM carts WHERE user_id = $1',
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({
        message: 'Cart not found',
      });
    }

    const cartId = cartResult.rows[0].id;

    const itemsResult = await client.query(
      `
      SELECT
        cart_items.product_id,
        cart_items.quantity,
        products.name,
        products.price,
        products.stock
      FROM cart_items
      JOIN products ON cart_items.product_id = products.id
      WHERE cart_items.cart_id = $1
      `,
      [cartId]
    );

    if (itemsResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({
        message: 'Cart is empty',
      });
    }

    let total = 0;

    for (const item of itemsResult.rows) {
      if (item.quantity > item.stock) {
        await client.query('ROLLBACK');
        return res.status(400).json({
          message: `Not enough stock for product: ${item.name}`,
        });
      }

      total += Number(item.price) * item.quantity;
    }

    const orderResult = await client.query(
      `
      INSERT INTO orders (user_id, total_price)
      VALUES ($1, $2)
      RETURNING *
      `,
      [req.user.id, total]
    );

    const order = orderResult.rows[0];

    for (const item of itemsResult.rows) {
      await client.query(
        `
        INSERT INTO order_items (order_id, product_id, product_name, price_at_purchase, quantity)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
          order.id,
          item.product_id,
          item.name,
          item.price,
          item.quantity,
        ]
      );

      await client.query(
        `
        UPDATE products
        SET stock = stock - $1
        WHERE id = $2
        `,
        [item.quantity, item.product_id]
      );
    }

    await client.query(
      'DELETE FROM cart_items WHERE cart_id = $1',
      [cartId]
    );

    await client.query('COMMIT');

    return res.status(201).json({
      message: 'Checkout successful',
      order,
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Checkout error:', error.message);

    return res.status(500).json({
      message: 'Server error during checkout',
      error: error.message,
    });
  } finally {
    client.release();
  }
};

module.exports = {
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  checkoutCart,
};
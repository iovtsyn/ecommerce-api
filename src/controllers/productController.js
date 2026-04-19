const pool = require('../config/db');

const getAllProducts = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY id ASC'
    );

    return res.status(200).json(result.rows);
  } catch (error) {
    console.error('Get all products error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching products',
      error: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Get product by id error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching product',
      error: error.message,
    });
  }
};

const createProduct = async (req, res) => {
  const { name, description, price, stock, on_sale, image_url } = req.body;

  try {
    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({
        message: 'Name, price, and stock are required',
      });
    }

    const result = await pool.query(
      `
      INSERT INTO products (name, description, price, stock, on_sale, image_url)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
      [
        name,
        description || null,
        price,
        stock,
        on_sale ?? false,
        image_url || null,
      ]
    );

    return res.status(201).json({
      message: 'Product created successfully',
      product: result.rows[0],
    });
  } catch (error) {
    console.error('Create product error:', error.message);
    return res.status(500).json({
      message: 'Server error while creating product',
      error: error.message,
    });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock, on_sale, image_url } = req.body;

  try {
    const existingProduct = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (existingProduct.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const currentProduct = existingProduct.rows[0];

    const result = await pool.query(
      `
      UPDATE products
      SET name = $1,
          description = $2,
          price = $3,
          stock = $4,
          on_sale = $5,
          image_url = $6
      WHERE id = $7
      RETURNING *
      `,
      [
        name ?? currentProduct.name,
        description ?? currentProduct.description,
        price ?? currentProduct.price,
        stock ?? currentProduct.stock,
        on_sale ?? currentProduct.on_sale,
        image_url ?? currentProduct.image_url,
        id,
      ]
    );

    return res.status(200).json({
      message: 'Product updated successfully',
      product: result.rows[0],
    });
  } catch (error) {
    console.error('Update product error:', error.message);
    return res.status(500).json({
      message: 'Server error while updating product',
      error: error.message,
    });
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      message: 'Product deleted successfully',
      product: result.rows[0],
    });
  } catch (error) {
    console.error('Delete product error:', error.message);
    return res.status(500).json({
      message: 'Server error while deleting product',
      error: error.message,
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
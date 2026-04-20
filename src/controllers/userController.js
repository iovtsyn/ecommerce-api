const bcrypt = require('bcrypt');
const pool = require('../config/db');

const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    if (req.user.id !== Number(id)) {
      return res.status(403).json({
        message: 'You can only view your own account',
      });
    }

    const result = await pool.query(
      `
      SELECT id, name, email, role, created_at
      FROM users
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Get user error:', error.message);
    return res.status(500).json({
      message: 'Server error while fetching user',
      error: error.message,
    });
  }
};

const updateUserById = async (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body;

  try {
    if (req.user.id !== Number(id)) {
      return res.status(403).json({
        message: 'You can only update your own account',
      });
    }

    const existingUserResult = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );

    if (existingUserResult.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const currentUser = existingUserResult.rows[0];

    let passwordHash = currentUser.password_hash;

    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    if (email && email !== currentUser.email) {
      const emailCheck = await pool.query(
        'SELECT id FROM users WHERE email = $1 AND id != $2',
        [email, id]
      );

      if (emailCheck.rows.length > 0) {
        return res.status(409).json({
          message: 'Email is already in use',
        });
      }
    }

    const updatedUserResult = await pool.query(
      `
      UPDATE users
      SET name = $1,
          email = $2,
          password_hash = $3
      WHERE id = $4
      RETURNING id, name, email, role, created_at
      `,
      [
        name ?? currentUser.name,
        email ?? currentUser.email,
        passwordHash,
        id,
      ]
    );

    return res.status(200).json({
      message: 'User updated successfully',
      user: updatedUserResult.rows[0],
    });
  } catch (error) {
    console.error('Update user error:', error.message);
    return res.status(500).json({
      message: 'Server error while updating user',
      error: error.message,
    });
  }
};

const deleteUserById = async (req, res) => {
  const { id } = req.params;

  try {
    if (req.user.id !== Number(id)) {
      return res.status(403).json({
        message: 'You can only delete your own account',
      });
    }

    const result = await pool.query(
      `
      DELETE FROM users
      WHERE id = $1
      RETURNING id, name, email, role, created_at
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.status(200).json({
      message: 'User deleted successfully',
      user: result.rows[0],
    });
  } catch (error) {
    console.error('Delete user error:', error.message);
    return res.status(500).json({
      message: 'Server error while deleting user',
      error: error.message,
    });
  }
};

module.exports = {
  getUserById,
  updateUserById,
  deleteUserById,
};
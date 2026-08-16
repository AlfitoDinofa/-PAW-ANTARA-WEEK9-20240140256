const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { success, error } = require('../utils/response');

/**
 * POST /api/auth/register
 * body: { username, password }
 */
async function register(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return error(res, { code: 400, message: 'Username dan password wajib diisi' });
    }

    const existing = await User.findOne({ where: { username } });
    if (existing) {
      return error(res, { code: 409, message: 'Username sudah dipakai' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed });

    return success(res, {
      code: 201,
      message: 'Registrasi berhasil',
      data: { id: user.id, username: user.username },
    });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

/**
 * POST /api/auth/login
 * body: { username, password }
 */
async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return error(res, { code: 400, message: 'Username dan password wajib diisi' });
    }

    const user = await User.findOne({ where: { username } });
    if (!user) {
      return error(res, { code: 401, message: 'Username atau password salah' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return error(res, { code: 401, message: 'Username atau password salah' });
    }

    // simpan session
    req.session.userId = user.id;
    req.session.username = user.username;

    return success(res, {
      message: 'Login berhasil',
      data: { id: user.id, username: user.username },
    });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

/**
 * POST /api/auth/logout
 */
async function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return error(res, { message: 'Gagal logout' });
    }
    res.clearCookie('connect.sid');
    return success(res, { message: 'Logout berhasil' });
  });
}

module.exports = { register, login, logout };

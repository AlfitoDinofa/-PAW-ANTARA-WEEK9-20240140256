const { error } = require('../utils/response');

/**
 * Middleware untuk memastikan request punya session login yang valid.
 * Session diisi saat login (req.session.userId & req.session.username).
 */
function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  return error(res, { code: 401, message: 'Kamu belum login, silakan login terlebih dahulu' });
}

module.exports = { isAuthenticated };

const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const JWT_SECRET = () => process.env.JWT_SECRET || 'winnys_dev_jwt_secret_change_in_production_2026';

function signAdminToken(admin) {
  return jwt.sign(
    {
      sub: admin._id.toString(),
      email: admin.email,
      role: admin.role,
      type: 'admin',
    },
    JWT_SECRET(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
  );
}

async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, JWT_SECRET());

    if (decoded.type !== 'admin') {
      return res.status(403).json({ success: false, message: 'Administrator access required' });
    }

    const admin = await Admin.findById(decoded.sub);
    if (!admin || !admin.isActive) {
      return res.status(401).json({ success: false, message: 'Administrator account is inactive or not found' });
    }

    req.admin = admin;
    return next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired authentication token' });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    if (!allowedRoles.includes(req.admin.role)) {
      return res.status(403).json({ success: false, message: 'Insufficient role permissions for this action' });
    }
    return next();
  };
}

module.exports = { signAdminToken, requireAdmin, requireRole };

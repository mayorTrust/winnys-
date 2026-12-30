const Admin = require('../models/Admin');
const { signAdminToken } = require('../middleware/auth');
const { isValidEmail, isNonEmptyString } = require('../middleware/validate');

async function adminLogin(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (!isValidEmail(email) || !isNonEmptyString(password, 6)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address and password.',
      });
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const matches = await admin.comparePassword(password);
    if (!matches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signAdminToken(admin);

    return res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getAdminProfile(req, res) {
  return res.json({
    success: true,
    admin: {
      id: req.admin._id,
      fullName: req.admin.fullName,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
}

async function changeAdminPassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!isNonEmptyString(currentPassword, 6) || !isNonEmptyString(newPassword, 8)) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.',
      });
    }

    const admin = await Admin.findById(req.admin._id).select('+passwordHash');
    const valid = await admin.comparePassword(currentPassword);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    admin.passwordHash = await Admin.hashPassword(newPassword);
    await admin.save();

    return res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  adminLogin,
  getAdminProfile,
  changeAdminPassword,
};

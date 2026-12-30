const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please try again later.' },
});

router.post('/admin/login', loginLimiter, authController.adminLogin);
router.get('/admin/me', requireAdmin, authController.getAdminProfile);
router.put('/admin/password', requireAdmin, authController.changeAdminPassword);

module.exports = router;

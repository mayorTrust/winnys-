const express = require('express');
const categoryController = require('../controllers/categoryController');
const { requireAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', categoryController.listCategories);
router.post('/', requireAdmin, requireRole('superadmin', 'admin', 'manager'), categoryController.createCategory);
router.put('/:id', requireAdmin, requireRole('superadmin', 'admin', 'manager'), categoryController.updateCategory);
router.delete('/:id', requireAdmin, requireRole('superadmin', 'admin'), categoryController.deleteCategory);

module.exports = router;

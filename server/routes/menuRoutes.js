const express = require('express');
const menuController = require('../controllers/menuController');
const { requireAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', menuController.listMenuItems);
router.get('/:idOrSlug', menuController.getMenuItem);
router.post('/', requireAdmin, requireRole('superadmin', 'admin', 'manager'), menuController.createMenuItem);
router.put('/:id', requireAdmin, requireRole('superadmin', 'admin', 'manager'), menuController.updateMenuItem);
router.delete('/:id', requireAdmin, requireRole('superadmin', 'admin'), menuController.deleteMenuItem);

module.exports = router;

const express = require('express');
const orderController = require('../controllers/orderController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public checkout & order tracking
router.post('/', orderController.createOrder);
router.get('/track/:orderNumber', orderController.getOrderByNumber);

// Admin order management
router.get('/', requireAdmin, orderController.listOrdersAdmin);
router.get('/:id', requireAdmin, orderController.getOrderAdmin);
router.patch('/:id/status', requireAdmin, orderController.updateOrderStatusAdmin);

module.exports = router;

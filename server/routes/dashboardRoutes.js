const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', requireAdmin, dashboardController.getDashboardSummary);

module.exports = router;

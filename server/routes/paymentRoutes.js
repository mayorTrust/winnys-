const express = require('express');
const paymentController = require('../controllers/paymentController');

const router = express.Router();

router.post('/initialize', paymentController.initializePayment);
router.get('/verify/:reference', paymentController.verifyPayment);
router.post('/webhook/paystack', paymentController.handlePaystackWebhook);

module.exports = router;

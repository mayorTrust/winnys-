const Order = require('../models/Order');
const Payment = require('../models/Payment');
const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const Customer = require('../models/Customer');
const paystackService = require('../services/paystackService');

async function finalizePaidOrder(order, payment) {
  if (order.paymentStatus === 'paid') {
    return order;
  }

  order.paymentStatus = 'paid';
  if (order.status === 'pending') {
    order.status = 'confirmed';
  }
  order.payment = payment._id;
  await order.save();

  // Deduct stock for supermarket products idempotently
  for (const item of order.items) {
    if (item.itemType === 'product') {
      const product = await Product.findById(item.itemId);
      if (product) {
        product.stock = Math.max(product.stock - item.quantity, 0);
        await product.save();

        await Inventory.findOneAndUpdate(
          { product: product._id },
          {
            $set: { quantityOnHand: product.stock },
            $push: {
              history: {
                change: -item.quantity,
                reason: 'order_deduction',
                note: `Order ${order.orderNumber} paid`,
                performedBy: 'paystack_verification',
              },
            },
          },
          { upsert: true }
        );
      }
    }
  }

  // Update customer stats
  if (order.customer) {
    await Customer.findByIdAndUpdate(order.customer, {
      $inc: { totalOrders: 1, totalSpent: order.totalAmount },
      $set: { lastOrderAt: new Date() },
    });
  }

  return order;
}

async function initializePayment(req, res, next) {
  try {
    const { orderId, callbackUrl } = req.body || {};
    if (!orderId) {
      return res.status(400).json({ success: false, message: 'orderId is required.' });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    if (order.paymentStatus === 'paid') {
      return res.status(400).json({ success: false, message: 'Order has already been paid.' });
    }

    const resolvedCallback =
      callbackUrl ||
      process.env.PAYSTACK_CALLBACK_URL ||
      `${(process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '')}/payment/callback`;

    const initResult = await paystackService.initializeTransaction({
      email: order.customerSnapshot.email,
      amountNgn: order.totalAmount,
      reference: order.paymentReference,
      callbackUrl: resolvedCallback,
      metadata: {
        orderId: order._id.toString(),
        orderNumber: order.orderNumber,
        division: order.division,
      },
    });

    const payment = await Payment.findOneAndUpdate(
      { reference: initResult.reference },
      {
        $set: {
          order: order._id,
          reference: initResult.reference,
          provider: 'paystack',
          amount: order.totalAmount,
          amountKobo: initResult.amountKobo,
          currency: 'NGN',
          status: 'pending',
          customerEmail: order.customerSnapshot.email,
          authorizationUrl: initResult.authorizationUrl,
          accessCode: initResult.accessCode,
          gatewayResponse: initResult.gatewayResponse,
          isTestSimulation: initResult.isTestSimulation,
          metadata: { orderNumber: order.orderNumber },
        },
      },
      { upsert: true, new: true }
    );

    order.payment = payment._id;
    await order.save();

    return res.json({
      success: true,
      data: {
        reference: payment.reference,
        authorizationUrl: payment.authorizationUrl,
        accessCode: payment.accessCode,
        amount: payment.amount,
        currency: payment.currency,
        isTestSimulation: payment.isTestSimulation,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function verifyPayment(req, res, next) {
  try {
    const { reference } = req.params;
    const { simulateOutcome } = req.query;

    if (!reference) {
      return res.status(400).json({ success: false, message: 'Payment reference is required.' });
    }

    const payment = await Payment.findOne({ reference });
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment record not found.' });
    }

    const order = await Order.findById(payment.order);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Associated order not found.' });
    }

    // Already verified and succeeded
    if (payment.verifiedByServer && payment.status === 'success') {
      return res.json({
        success: true,
        verified: true,
        data: { payment, order },
      });
    }

    const verification = await paystackService.verifyTransaction(reference, { simulateOutcome });

    // Validate paid amount matches expected amount when live/test Paystack API returns amountKobo
    if (
      verification.verified &&
      verification.amountKobo !== null &&
      verification.amountKobo < payment.amountKobo
    ) {
      payment.status = 'failed';
      payment.gatewayResponse = 'Amount mismatch detected during server verification.';
      payment.verifiedByServer = true;
      await payment.save();

      order.paymentStatus = 'failed';
      await order.save();

      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Payment amount mismatch detected.',
        data: { payment, order },
      });
    }

    payment.status = verification.status;
    payment.channel = verification.channel;
    payment.paidAt = verification.paidAt;
    payment.gatewayResponse = verification.gatewayResponse;
    payment.verifiedByServer = true;
    await payment.save();

    if (verification.verified) {
      await finalizePaidOrder(order, payment);
    } else if (verification.status === 'failed') {
      order.paymentStatus = 'failed';
      await order.save();
    }

    return res.json({
      success: true,
      verified: verification.verified,
      data: { payment, order },
    });
  } catch (err) {
    return next(err);
  }
}

async function handlePaystackWebhook(req, res, next) {
  try {
    const signature = req.headers['x-paystack-signature'];
    const rawBody = req.rawBody || JSON.stringify(req.body || {});

    if (!paystackService.verifyWebhookSignature(rawBody, signature)) {
      return res.status(401).json({ success: false, message: 'Invalid Paystack webhook signature.' });
    }

    const event = req.body;
    if (event?.event === 'charge.success' && event?.data?.reference) {
      const payment = await Payment.findOne({ reference: event.data.reference });
      if (payment) {
        const order = await Order.findById(payment.order);
        if (order && Number(event.data.amount) >= payment.amountKobo) {
          payment.status = 'success';
          payment.channel = event.data.channel || payment.channel;
          payment.paidAt = event.data.paid_at ? new Date(event.data.paid_at) : new Date();
          payment.gatewayResponse = event.data.gateway_response || 'Webhook confirmed';
          payment.verifiedByServer = true;
          await payment.save();
          await finalizePaidOrder(order, payment);
        }
      }
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  initializePayment,
  verifyPayment,
  handlePaystackWebhook,
};

const Order = require('../models/Order');
const Product = require('../models/Product');
const MenuItem = require('../models/MenuItem');
const Customer = require('../models/Customer');
const { isValidEmail, isNonEmptyString, generateReference } = require('../middleware/validate');

const DELIVERY_FEE_MAGBON_NGN = 1500;

async function createOrder(req, res, next) {
  try {
    const {
      customer = {},
      fulfillmentType = 'delivery',
      deliveryAddress = '',
      deliveryNotes = '',
      paymentMethod = 'paystack',
      items = [],
    } = req.body || {};

    if (!isNonEmptyString(customer.fullName, 2)) {
      return res.status(400).json({ success: false, message: 'Customer full name is required.' });
    }
    if (!isValidEmail(customer.email)) {
      return res.status(400).json({ success: false, message: 'A valid customer email is required.' });
    }
    if (!isNonEmptyString(customer.phone, 7)) {
      return res.status(400).json({ success: false, message: 'A valid phone number is required.' });
    }
    if (!['delivery', 'pickup', 'dine-in'].includes(fulfillmentType)) {
      return res.status(400).json({ success: false, message: 'Invalid fulfillment type.' });
    }
    if (fulfillmentType === 'delivery' && !isNonEmptyString(deliveryAddress, 5)) {
      return res.status(400).json({
        success: false,
        message: 'Delivery address is required for delivery orders.',
      });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Your cart is empty.' });
    }

    // Recompute prices strictly from database records — never trust client totals
    const resolvedItems = [];
    let hasProduct = false;
    let hasMeal = false;

    for (const rawItem of items) {
      const qty = Math.floor(Number(rawItem.quantity));
      if (!qty || qty < 1 || qty > 200) {
        return res.status(400).json({ success: false, message: 'Invalid item quantity.' });
      }

      if (rawItem.itemType === 'product') {
        hasProduct = true;
        const product = await Product.findById(rawItem.itemId);
        if (!product) {
          return res.status(404).json({ success: false, message: 'One or more products no longer exist.' });
        }
        if (!product.isAvailable || product.stock < qty) {
          return res.status(400).json({
            success: false,
            message: `${product.name} does not have enough stock available.`,
          });
        }
        const lineTotal = product.price * qty;
        resolvedItems.push({
          itemType: 'product',
          itemId: product._id,
          name: product.name,
          image: product.thumbnail,
          unitPrice: product.price,
          quantity: qty,
          lineTotal,
        });
      } else if (rawItem.itemType === 'meal') {
        hasMeal = true;
        const meal = await MenuItem.findById(rawItem.itemId);
        if (!meal) {
          return res.status(404).json({ success: false, message: 'One or more menu items no longer exist.' });
        }
        if (!meal.isAvailable) {
          return res.status(400).json({
            success: false,
            message: `${meal.name} is currently unavailable.`,
          });
        }
        const lineTotal = meal.price * qty;
        resolvedItems.push({
          itemType: 'meal',
          itemId: meal._id,
          name: meal.name,
          image: meal.image,
          unitPrice: meal.price,
          quantity: qty,
          lineTotal,
        });
      } else {
        return res.status(400).json({ success: false, message: 'Invalid item type.' });
      }
    }

    const subtotal = resolvedItems.reduce((sum, i) => sum + i.lineTotal, 0);
    const deliveryFee = fulfillmentType === 'delivery' ? DELIVERY_FEE_MAGBON_NGN : 0;
    const totalAmount = subtotal + deliveryFee;
    const division = hasProduct && hasMeal ? 'mixed' : hasMeal ? 'meals' : 'mart';

    // Upsert customer record
    const normalizedEmail = customer.email.trim().toLowerCase();
    const customerDoc = await Customer.findOneAndUpdate(
      { email: normalizedEmail },
      {
        $set: {
          fullName: customer.fullName.trim(),
          phone: customer.phone.trim(),
          ...(deliveryAddress.trim() ? { defaultAddress: deliveryAddress.trim() } : {}),
        },
      },
      { upsert: true, new: true }
    );

    const orderNumber = generateReference('WIN');
    const paymentReference = generateReference('PAY');

    const order = await Order.create({
      orderNumber,
      customer: customerDoc._id,
      customerSnapshot: {
        fullName: customer.fullName.trim(),
        email: normalizedEmail,
        phone: customer.phone.trim(),
      },
      division,
      fulfillmentType,
      deliveryAddress: deliveryAddress.trim(),
      deliveryNotes: deliveryNotes.trim(),
      items: resolvedItems,
      subtotal,
      deliveryFee,
      totalAmount,
      status: paymentMethod === 'pay_on_pickup' ? 'confirmed' : 'pending',
      paymentStatus: 'pending',
      paymentMethod: ['paystack', 'pay_on_pickup'].includes(paymentMethod)
        ? paymentMethod
        : 'paystack',
      paymentReference,
    });

    if (paymentMethod === 'pay_on_pickup') {
      await Customer.findByIdAndUpdate(customerDoc._id, {
        $inc: { totalOrders: 1 },
        $set: { lastOrderAt: new Date() },
      });
    }

    return res.status(201).json({ success: true, data: order });
  } catch (err) {
    return next(err);
  }
}

async function getOrderByNumber(req, res, next) {
  try {
    const { orderNumber } = req.params;
    const order = await Order.findOne({
      $or: [{ orderNumber }, { paymentReference: orderNumber }],
    })
      .populate('payment')
      .lean();

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    return res.json({ success: true, data: order });
  } catch (err) {
    return next(err);
  }
}

async function listOrdersAdmin(req, res, next) {
  try {
    const { status, paymentStatus, division, limit = 50, page = 1 } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (paymentStatus && paymentStatus !== 'all') filter.paymentStatus = paymentStatus;
    if (division && division !== 'all') filter.division = division;

    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
    const safePage = Math.max(Number(page) || 1, 1);

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .populate('payment')
        .lean(),
      Order.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      data: orders,
      pagination: { total, page: safePage, limit: safeLimit },
    });
  } catch (err) {
    return next(err);
  }
}

async function getOrderAdmin(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate('payment').populate('customer').lean();
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    return res.json({ success: true, data: order });
  } catch (err) {
    return next(err);
  }
}

async function updateOrderStatusAdmin(req, res, next) {
  try {
    const { status, paymentStatus } = req.body || {};
    const validStatuses = [
      'pending',
      'confirmed',
      'preparing',
      'ready',
      'out_for_delivery',
      'delivered',
      'completed',
      'cancelled',
    ];
    const validPaymentStatuses = ['pending', 'paid', 'failed', 'refunded'];

    const updates = {};
    if (status) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid order status.' });
      }
      updates.status = status;
    }
    if (paymentStatus) {
      if (!validPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({ success: false, message: 'Invalid payment status.' });
      }
      updates.paymentStatus = paymentStatus;
    }

    const order = await Order.findByIdAndUpdate(req.params.id, updates, { new: true }).populate('payment');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    return res.json({ success: true, data: order });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createOrder,
  getOrderByNumber,
  listOrdersAdmin,
  getOrderAdmin,
  updateOrderStatusAdmin,
};

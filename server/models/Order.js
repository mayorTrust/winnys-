const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    itemType: { type: String, enum: ['product', 'meal'], required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    image: { type: String, trim: true, default: '' },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    customerSnapshot: {
      fullName: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phone: { type: String, required: true, trim: true },
    },
    division: { type: String, enum: ['mart', 'meals', 'mixed'], required: true },
    fulfillmentType: {
      type: String,
      enum: ['delivery', 'pickup', 'dine-in'],
      required: true,
      default: 'delivery',
    },
    deliveryAddress: { type: String, trim: true, default: '' },
    deliveryNotes: { type: String, trim: true, maxlength: 500, default: '' },
    items: {
      type: [orderItemSchema],
      validate: [(arr) => arr.length > 0, 'Order must include at least one item'],
    },
    subtotal: { type: Number, required: true, min: 0 },
    deliveryFee: { type: Number, required: true, min: 0, default: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'preparing',
        'ready',
        'out_for_delivery',
        'delivered',
        'completed',
        'cancelled',
      ],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
      index: true,
    },
    paymentMethod: {
      type: String,
      enum: ['paystack', 'pay_on_pickup'],
      default: 'paystack',
    },
    paymentReference: { type: String, trim: true, index: true },
    payment: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  },
  { timestamps: true }
);

const OrderItem = mongoose.model('OrderItem', orderItemSchema);
const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
module.exports.OrderItem = OrderItem;
module.exports.orderItemSchema = orderItemSchema;

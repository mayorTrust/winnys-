const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    reference: { type: String, required: true, unique: true, index: true },
    provider: { type: String, enum: ['paystack'], default: 'paystack' },
    amount: { type: Number, required: true, min: 0 },
    amountKobo: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'NGN' },
    status: {
      type: String,
      enum: ['pending', 'success', 'failed', 'abandoned'],
      default: 'pending',
      index: true,
    },
    channel: { type: String, trim: true, default: '' },
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    authorizationUrl: { type: String, trim: true, default: '' },
    accessCode: { type: String, trim: true, default: '' },
    paidAt: { type: Date, default: null },
    gatewayResponse: { type: String, trim: true, default: '' },
    verifiedByServer: { type: Boolean, default: false },
    isTestSimulation: { type: Boolean, default: false },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);

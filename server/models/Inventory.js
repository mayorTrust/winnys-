const mongoose = require('mongoose');

const inventoryHistorySchema = new mongoose.Schema(
  {
    change: { type: Number, required: true },
    reason: {
      type: String,
      enum: ['initial_seed', 'restock', 'order_deduction', 'order_restoration', 'manual_adjustment'],
      required: true,
    },
    note: { type: String, trim: true, default: '' },
    performedBy: { type: String, trim: true, default: 'system' },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const inventorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      unique: true,
      index: true,
    },
    quantityOnHand: { type: Number, required: true, min: 0, default: 0 },
    reservedQuantity: { type: Number, min: 0, default: 0 },
    reorderLevel: { type: Number, min: 0, default: 10 },
    lastRestockedAt: { type: Date, default: null },
    history: [inventoryHistorySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inventory', inventorySchema);

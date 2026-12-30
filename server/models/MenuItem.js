const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', index: true },
    categoryName: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true, trim: true, maxlength: 1500 },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true, trim: true },
    preparationTime: { type: String, trim: true, default: '20–30 mins' },
    dietaryTags: [{ type: String, trim: true }],
    isAvailable: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

menuItemSchema.index({ name: 'text', description: 'text', categoryName: 'text' });

module.exports = mongoose.model('MenuItem', menuItemSchema);

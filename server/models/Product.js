const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, trim: true, uppercase: true, default: '' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', index: true },
    categoryName: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    shortDescription: { type: String, trim: true, maxlength: 300, default: '' },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0, default: null },
    unit: { type: String, trim: true, default: 'Each' },
    thumbnail: { type: String, required: true, trim: true },
    images: [{ type: String, trim: true }],
    stock: { type: Number, required: true, min: 0, default: 0 },
    lowStockThreshold: { type: Number, min: 0, default: 10 },
    isAvailable: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isSample: { type: Boolean, default: false },
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', categoryName: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);

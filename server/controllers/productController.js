const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Inventory = require('../models/Inventory');
const { slugify, isNonEmptyString } = require('../middleware/validate');

async function listProducts(req, res, next) {
  try {
    const {
      search = '',
      category = '',
      sort = 'featured',
      featured,
      inStock,
      limit = 50,
      page = 1,
    } = req.query;

    const filter = {};
    if (category && category !== 'All') {
      filter.categoryName = new RegExp(`^${category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (inStock === 'true') {
      filter.isAvailable = true;
      filter.stock = { $gt: 0 };
    }
    if (search.trim()) {
      const safeRegex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: safeRegex },
        { description: safeRegex },
        { categoryName: safeRegex },
        { tags: safeRegex },
      ];
    }

    let sortObj = { isFeatured: -1, createdAt: -1 };
    if (sort === 'price_asc') sortObj = { price: 1 };
    else if (sort === 'price_desc') sortObj = { price: -1 };
    else if (sort === 'name_asc') sortObj = { name: 1 };
    else if (sort === 'newest') sortObj = { createdAt: -1 };

    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
    const safePage = Math.max(Number(page) || 1, 1);
    const skip = (safePage - 1) * safeLimit;

    const [items, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(safeLimit).lean(),
      Product.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      data: items,
      pagination: {
        total,
        page: safePage,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit),
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getProduct(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.Types.ObjectId.isValid(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const product = await Product.findOne(query).lean();
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const related = await Product.find({
      _id: { $ne: product._id },
      categoryName: product.categoryName,
      isAvailable: true,
    })
      .limit(4)
      .lean();

    return res.json({ success: true, data: product, related });
  } catch (err) {
    return next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const {
      name,
      categoryName,
      description,
      shortDescription = '',
      price,
      compareAtPrice = null,
      unit = 'Each',
      thumbnail,
      images = [],
      stock = 0,
      lowStockThreshold = 10,
      isAvailable = true,
      isFeatured = false,
      isSample = false,
      tags = [],
      sku = '',
    } = req.body || {};

    if (!isNonEmptyString(name, 2) || !isNonEmptyString(categoryName, 2) || !isNonEmptyString(description, 5)) {
      return res.status(400).json({
        success: false,
        message: 'Product name, category, and description are required.',
      });
    }

    const numericPrice = Number(price);
    const numericStock = Math.max(Number(stock) || 0, 0);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ success: false, message: 'Valid NGN price is required.' });
    }

    const imagePath = thumbnail || '/images/prod-rice.webp';
    const baseSlug = slugify(name);
    const existingSlug = await Product.findOne({ slug: baseSlug });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString(36).slice(-4)}` : baseSlug;

    const categoryDoc = await Category.findOne({
      division: 'mart',
      name: new RegExp(`^${categoryName.trim()}$`, 'i'),
    });

    const product = await Product.create({
      name: name.trim(),
      slug,
      sku: sku.trim() || `WM-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      category: categoryDoc ? categoryDoc._id : undefined,
      categoryName: categoryName.trim(),
      description: description.trim(),
      shortDescription: shortDescription.trim() || description.trim().slice(0, 140),
      price: numericPrice,
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
      unit: unit.trim(),
      thumbnail: imagePath,
      images: Array.isArray(images) && images.length > 0 ? images : [imagePath],
      stock: numericStock,
      lowStockThreshold: Number(lowStockThreshold) || 10,
      isAvailable: Boolean(isAvailable),
      isFeatured: Boolean(isFeatured),
      isSample: Boolean(isSample),
      tags: Array.isArray(tags) ? tags : [],
    });

    await Inventory.create({
      product: product._id,
      quantityOnHand: numericStock,
      reorderLevel: Number(lowStockThreshold) || 10,
      lastRestockedAt: new Date(),
      history: [
        {
          change: numericStock,
          reason: 'restock',
          note: 'Initial product creation',
          performedBy: req.admin?.email || 'admin',
        },
      ],
    });

    return res.status(201).json({ success: true, data: product });
  } catch (err) {
    return next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const prevStock = product.stock;
    const fields = [
      'name',
      'categoryName',
      'description',
      'shortDescription',
      'unit',
      'thumbnail',
      'images',
      'isAvailable',
      'isFeatured',
      'isSample',
      'tags',
      'sku',
    ];

    for (const field of fields) {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    }

    if (req.body.price !== undefined) {
      const p = Number(req.body.price);
      if (Number.isNaN(p) || p < 0) {
        return res.status(400).json({ success: false, message: 'Invalid price value.' });
      }
      product.price = p;
    }

    if (req.body.compareAtPrice !== undefined) {
      product.compareAtPrice = req.body.compareAtPrice ? Number(req.body.compareAtPrice) : null;
    }

    if (req.body.stock !== undefined) {
      const s = Number(req.body.stock);
      if (Number.isNaN(s) || s < 0) {
        return res.status(400).json({ success: false, message: 'Stock cannot be negative.' });
      }
      product.stock = s;
    }

    if (req.body.lowStockThreshold !== undefined) {
      product.lowStockThreshold = Math.max(Number(req.body.lowStockThreshold) || 0, 0);
    }

    if (req.body.thumbnail && (!req.body.images || req.body.images.length === 0)) {
      product.images = [req.body.thumbnail];
    }

    await product.save();

    if (product.stock !== prevStock) {
      const delta = product.stock - prevStock;
      await Inventory.findOneAndUpdate(
        { product: product._id },
        {
          $set: {
            quantityOnHand: product.stock,
            reorderLevel: product.lowStockThreshold,
            ...(delta > 0 ? { lastRestockedAt: new Date() } : {}),
          },
          $push: {
            history: {
              change: delta,
              reason: delta > 0 ? 'restock' : 'manual_adjustment',
              note: 'Updated via Admin Dashboard',
              performedBy: req.admin?.email || 'admin',
            },
          },
        },
        { upsert: true }
      );
    }

    return res.json({ success: true, data: product });
  } catch (err) {
    return next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    await Inventory.deleteOne({ product: product._id });
    return res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (err) {
    return next(err);
  }
}

async function uploadMedia(req, res) {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No image file provided.' });
  }
  const url = `/uploads/${req.file.filename}`;
  return res.status(201).json({ success: true, url });
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadMedia,
};

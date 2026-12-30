const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const Category = require('../models/Category');
const { slugify, isNonEmptyString } = require('../middleware/validate');

async function listMenuItems(req, res, next) {
  try {
    const { search = '', category = '', availableOnly, featured } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.categoryName = new RegExp(`^${category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    }
    if (availableOnly === 'true') {
      filter.isAvailable = true;
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search.trim()) {
      const safeRegex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: safeRegex }, { description: safeRegex }, { categoryName: safeRegex }];
    }

    const items = await MenuItem.find(filter).sort({ isFeatured: -1, categoryName: 1, name: 1 }).lean();
    return res.json({ success: true, data: items });
  } catch (err) {
    return next(err);
  }
}

async function getMenuItem(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.Types.ObjectId.isValid(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const item = await MenuItem.findOne(query).lean();
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found.' });
    }
    return res.json({ success: true, data: item });
  } catch (err) {
    return next(err);
  }
}

async function createMenuItem(req, res, next) {
  try {
    const {
      name,
      categoryName,
      description,
      price,
      image,
      preparationTime = '20–30 mins',
      dietaryTags = [],
      isAvailable = true,
      isFeatured = false,
      isSample = false,
    } = req.body || {};

    if (!isNonEmptyString(name, 2) || !isNonEmptyString(categoryName, 2) || !isNonEmptyString(description, 5)) {
      return res.status(400).json({
        success: false,
        message: 'Meal name, category, and description are required.',
      });
    }

    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ success: false, message: 'Valid NGN price is required.' });
    }

    const baseSlug = slugify(name);
    const existing = await MenuItem.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString(36).slice(-4)}` : baseSlug;

    const categoryDoc = await Category.findOne({
      division: 'meals',
      name: new RegExp(`^${categoryName.trim()}$`, 'i'),
    });

    const item = await MenuItem.create({
      name: name.trim(),
      slug,
      category: categoryDoc ? categoryDoc._id : undefined,
      categoryName: categoryName.trim(),
      description: description.trim(),
      price: numericPrice,
      image: image || '/images/food-african.webp',
      preparationTime: preparationTime.trim(),
      dietaryTags: Array.isArray(dietaryTags) ? dietaryTags : [],
      isAvailable: Boolean(isAvailable),
      isFeatured: Boolean(isFeatured),
      isSample: Boolean(isSample),
    });

    return res.status(201).json({ success: true, data: item });
  } catch (err) {
    return next(err);
  }
}

async function updateMenuItem(req, res, next) {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found.' });
    }

    const fields = [
      'name',
      'categoryName',
      'description',
      'image',
      'preparationTime',
      'dietaryTags',
      'isAvailable',
      'isFeatured',
      'isSample',
    ];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    }

    if (req.body.price !== undefined) {
      const p = Number(req.body.price);
      if (Number.isNaN(p) || p < 0) {
        return res.status(400).json({ success: false, message: 'Invalid price value.' });
      }
      item.price = p;
    }

    await item.save();
    return res.json({ success: true, data: item });
  } catch (err) {
    return next(err);
  }
}

async function deleteMenuItem(req, res, next) {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found.' });
    }
    return res.json({ success: true, message: 'Menu item deleted successfully.' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};

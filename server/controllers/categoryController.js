const Category = require('../models/Category');
const { slugify, isNonEmptyString } = require('../middleware/validate');

async function listCategories(req, res, next) {
  try {
    const filter = {};
    if (req.query.division && ['mart', 'meals'].includes(req.query.division)) {
      filter.division = req.query.division;
    }
    if (req.query.includeInactive !== 'true') {
      filter.isActive = true;
    }

    const categories = await Category.find(filter).sort({ sortOrder: 1, name: 1 }).lean();
    return res.json({ success: true, data: categories });
  } catch (err) {
    return next(err);
  }
}

async function createCategory(req, res, next) {
  try {
    const { name, division, description = '', sortOrder = 0 } = req.body || {};
    if (!isNonEmptyString(name, 2) || !['mart', 'meals'].includes(division)) {
      return res.status(400).json({
        success: false,
        message: 'Valid category name and division (mart or meals) are required.',
      });
    }

    const slug = `${division}-${slugify(name)}`;
    const category = await Category.create({
      name: name.trim(),
      slug,
      division,
      description: description.trim(),
      sortOrder: Number(sortOrder) || 0,
    });

    return res.status(201).json({ success: true, data: category });
  } catch (err) {
    return next(err);
  }
}

async function updateCategory(req, res, next) {
  try {
    const updates = {};
    if (isNonEmptyString(req.body.name, 2)) updates.name = req.body.name.trim();
    if (typeof req.body.description === 'string') updates.description = req.body.description.trim();
    if (req.body.sortOrder !== undefined) updates.sortOrder = Number(req.body.sortOrder) || 0;
    if (typeof req.body.isActive === 'boolean') updates.isActive = req.body.isActive;

    const category = await Category.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    return res.json({ success: true, data: category });
  } catch (err) {
    return next(err);
  }
}

async function deleteCategory(req, res, next) {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }
    return res.json({ success: true, message: 'Category deleted.' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};

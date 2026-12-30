const express = require('express');
const productController = require('../controllers/productController');
const { requireAdmin, requireRole } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');

const router = express.Router();

router.get('/', productController.listProducts);
router.get('/:idOrSlug', productController.getProduct);

router.post(
  '/upload',
  requireAdmin,
  requireRole('superadmin', 'admin', 'manager'),
  uploadImage.single('image'),
  productController.uploadMedia
);
router.post('/', requireAdmin, requireRole('superadmin', 'admin', 'manager'), productController.createProduct);
router.put('/:id', requireAdmin, requireRole('superadmin', 'admin', 'manager'), productController.updateProduct);
router.delete('/:id', requireAdmin, requireRole('superadmin', 'admin'), productController.deleteProduct);

module.exports = router;

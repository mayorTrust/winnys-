const express = require('express');
const enquiryController = require('../controllers/enquiryController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public submission routes
router.post('/contact', enquiryController.submitContactEnquiry);
router.post('/catering', enquiryController.submitCateringEnquiry);

// Admin management routes
router.get('/admin', requireAdmin, enquiryController.listEnquiriesAdmin);
router.patch('/admin/contact/:id', requireAdmin, enquiryController.updateContactEnquiryAdmin);
router.patch('/admin/catering/:id', requireAdmin, enquiryController.updateCateringEnquiryAdmin);

module.exports = router;

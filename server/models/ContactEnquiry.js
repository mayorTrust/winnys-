const mongoose = require('mongoose');

const contactEnquirySchema = new mongoose.Schema(
  {
    enquiryNumber: { type: String, required: true, unique: true },
    enquiryType: {
      type: String,
      enum: [
        'general',
        'customer_support',
        'business_partnership',
        'mart_enquiry',
        'meals_enquiry',
      ],
      default: 'general',
    },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, maxlength: 30, default: '' },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 2500 },
    status: {
      type: String,
      enum: ['new', 'in_progress', 'resolved', 'archived'],
      default: 'new',
      index: true,
    },
    adminNotes: { type: String, trim: true, maxlength: 1000, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactEnquiry', contactEnquirySchema);

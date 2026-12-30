const mongoose = require('mongoose');

const cateringEnquirySchema = new mongoose.Schema(
  {
    enquiryNumber: { type: String, required: true, unique: true },
    serviceType: {
      type: String,
      enum: [
        'outdoor_catering',
        'corporate_catering',
        'event_birthday',
        'bulk_soup',
        'special_request',
      ],
      required: true,
    },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    organization: { type: String, trim: true, maxlength: 150, default: '' },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    eventDate: { type: String, trim: true, default: '' },
    guestCount: { type: Number, min: 1, default: null },
    eventLocation: { type: String, trim: true, maxlength: 250, default: '' },
    budgetRange: { type: String, trim: true, maxlength: 100, default: '' },
    preferredCuisine: { type: String, trim: true, maxlength: 200, default: '' },
    details: { type: String, required: true, trim: true, maxlength: 2500 },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoted', 'confirmed', 'completed', 'archived'],
      default: 'new',
      index: true,
    },
    adminNotes: { type: String, trim: true, maxlength: 1000, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CateringEnquiry', cateringEnquirySchema);

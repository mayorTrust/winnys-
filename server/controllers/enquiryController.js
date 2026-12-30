const ContactEnquiry = require('../models/ContactEnquiry');
const CateringEnquiry = require('../models/CateringEnquiry');
const { isValidEmail, isNonEmptyString, generateReference } = require('../middleware/validate');

async function submitContactEnquiry(req, res, next) {
  try {
    const {
      enquiryType = 'general',
      fullName,
      email,
      phone = '',
      subject,
      message,
    } = req.body || {};

    if (!isNonEmptyString(fullName, 2)) {
      return res.status(400).json({ success: false, message: 'Please enter your full name.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (!isNonEmptyString(subject, 3) || !isNonEmptyString(message, 10)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a subject and a detailed message (at least 10 characters).',
      });
    }

    const enquiry = await ContactEnquiry.create({
      enquiryNumber: generateReference('ENQ'),
      enquiryType,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for contacting WINNYS. Your enquiry has been received.',
      data: enquiry,
    });
  } catch (err) {
    return next(err);
  }
}

async function submitCateringEnquiry(req, res, next) {
  try {
    const {
      serviceType = 'outdoor_catering',
      fullName,
      organization = '',
      email,
      phone,
      eventDate = '',
      guestCount = null,
      eventLocation = '',
      budgetRange = '',
      preferredCuisine = '',
      details,
    } = req.body || {};

    if (!isNonEmptyString(fullName, 2)) {
      return res.status(400).json({ success: false, message: 'Please provide your full name.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }
    if (!isNonEmptyString(phone, 7)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid phone number.' });
    }
    if (!isNonEmptyString(details, 10)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide details of your catering or bulk soup request.',
      });
    }

    const enquiry = await CateringEnquiry.create({
      enquiryNumber: generateReference('CAT'),
      serviceType,
      fullName: fullName.trim(),
      organization: organization.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      eventDate: String(eventDate).trim(),
      guestCount: guestCount ? Number(guestCount) : null,
      eventLocation: eventLocation.trim(),
      budgetRange: budgetRange.trim(),
      preferredCuisine: preferredCuisine.trim(),
      details: details.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Your catering enquiry has been submitted. Our hospitality team will respond promptly.',
      data: enquiry,
    });
  } catch (err) {
    return next(err);
  }
}

async function listEnquiriesAdmin(req, res, next) {
  try {
    const [contactEnquiries, cateringEnquiries] = await Promise.all([
      ContactEnquiry.find().sort({ createdAt: -1 }).limit(100).lean(),
      CateringEnquiry.find().sort({ createdAt: -1 }).limit(100).lean(),
    ]);

    return res.json({
      success: true,
      data: {
        contact: contactEnquiries,
        catering: cateringEnquiries,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function updateContactEnquiryAdmin(req, res, next) {
  try {
    const updates = {};
    if (req.body.status) updates.status = req.body.status;
    if (typeof req.body.adminNotes === 'string') updates.adminNotes = req.body.adminNotes.trim();

    const enquiry = await ContactEnquiry.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Contact enquiry not found.' });
    }
    return res.json({ success: true, data: enquiry });
  } catch (err) {
    return next(err);
  }
}

async function updateCateringEnquiryAdmin(req, res, next) {
  try {
    const updates = {};
    if (req.body.status) updates.status = req.body.status;
    if (typeof req.body.adminNotes === 'string') updates.adminNotes = req.body.adminNotes.trim();

    const enquiry = await CateringEnquiry.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Catering enquiry not found.' });
    }
    return res.json({ success: true, data: enquiry });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  submitContactEnquiry,
  submitCateringEnquiry,
  listEnquiriesAdmin,
  updateContactEnquiryAdmin,
  updateCateringEnquiryAdmin,
};

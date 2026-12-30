import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../buttons/Button';

const SERVICE_TYPES = [
  { value: 'outdoor_catering', label: 'Outdoor Event Catering' },
  { value: 'corporate_catering', label: 'Corporate & Office Catering' },
  { value: 'event_birthday', label: 'Birthday & Celebration Food Service' },
  { value: 'bulk_soup', label: 'Bulk Soup Orders (Litres / Bowls)' },
  { value: 'special_request', label: 'Special Food & Custom Menu Request' },
];

export function CateringForm({ defaultService = 'outdoor_catering' }) {
  const [form, setForm] = useState({
    serviceType: defaultService,
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: '',
    eventLocation: '',
    preferredCuisine: 'African & Chinese Mix',
    budgetRange: '',
    details: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setError('Please enter a valid telephone number.');
      return;
    }
    if (form.details.trim().length < 10) {
      setError('Please describe your catering or bulk soup requirements (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitCateringEnquiry({
        ...form,
        guestCount: form.guestCount ? Number(form.guestCount) : null,
      });
      setSubmittedRef(res.data?.enquiryNumber || 'RECEIVED');
      setForm({
        serviceType: defaultService,
        fullName: '',
        organization: '',
        email: '',
        phone: '',
        eventDate: '',
        guestCount: '',
        eventLocation: '',
        preferredCuisine: 'African & Chinese Mix',
        budgetRange: '',
        details: '',
      });
    } catch (err) {
      setError(err.message || 'Unable to submit catering enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-winnys-border bg-winnys-ivory/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-winnys-red" />
        <h3 className="mt-4 font-display text-xl font-bold text-winnys-charcoal">
          Catering Request Submitted
        </h3>
        <p className="mt-2 text-sm text-winnys-muted">
          Thank you for considering Winny&apos;s Meals. Reference:{' '}
          <span className="font-semibold text-winnys-charcoal">{submittedRef}</span>. Our
          hospitality coordinators will contact you with next steps.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmittedRef('')}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-winnys-red/30 bg-winnys-red-soft p-3.5 text-sm text-winnys-red">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label htmlFor="catering-serviceType" className="label-winnys">Service Type *</label>
        <select
          id="catering-serviceType"
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="input-winnys"
        >
          {SERVICE_TYPES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="catering-fullName" className="label-winnys">Full Name *</label>
          <input
            id="catering-fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="input-winnys"
          />
        </div>
        <div>
          <label htmlFor="catering-organization" className="label-winnys">Company / Host (Optional)</label>
          <input
            id="catering-organization"
            name="organization"
            type="text"
            value={form.organization}
            onChange={handleChange}
            placeholder="Organization or event host"
            className="input-winnys"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="catering-email" className="label-winnys">Email Address *</label>
          <input
            id="catering-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="input-winnys"
          />
        </div>
        <div>
          <label htmlFor="catering-phone" className="label-winnys">Telephone / WhatsApp *</label>
          <input
            id="catering-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 080..."
            className="input-winnys"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="catering-eventDate" className="label-winnys">Preferred Date</label>
          <input
            id="catering-eventDate"
            name="eventDate"
            type="date"
            value={form.eventDate}
            onChange={handleChange}
            className="input-winnys"
          />
        </div>
        <div>
          <label htmlFor="catering-guestCount" className="label-winnys">Estimated Guests / Bowls</label>
          <input
            id="catering-guestCount"
            name="guestCount"
            type="number"
            min="1"
            value={form.guestCount}
            onChange={handleChange}
            placeholder="e.g. 50"
            className="input-winnys"
          />
        </div>
        <div>
          <label htmlFor="catering-cuisine" className="label-winnys">Preferred Menu Style</label>
          <input
            id="catering-cuisine"
            name="preferredCuisine"
            type="text"
            value={form.preferredCuisine}
            onChange={handleChange}
            placeholder="African, Chinese, Pastries..."
            className="input-winnys"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="catering-location" className="label-winnys">Event Location / Delivery Area</label>
          <input
            id="catering-location"
            name="eventLocation"
            type="text"
            value={form.eventLocation}
            onChange={handleChange}
            placeholder="e.g. Magbon, Oko-Afo, Badagry Expressway, Lagos"
            className="input-winnys"
          />
        </div>
        <div>
          <label htmlFor="catering-budget" className="label-winnys">Estimated Budget (NGN, Optional)</label>
          <input
            id="catering-budget"
            name="budgetRange"
            type="text"
            value={form.budgetRange}
            onChange={handleChange}
            placeholder="e.g. ₦150,000 – ₦300,000"
            className="input-winnys"
          />
        </div>
      </div>

      <div>
        <label htmlFor="catering-details" className="label-winnys">Menu &amp; Service Requirements *</label>
        <textarea
          id="catering-details"
          name="details"
          rows={4}
          required
          value={form.details}
          onChange={handleChange}
          placeholder="Tell us about dishes, soup types (e.g. Egusi, Efo Riro, Afang), serving style, or delivery timing..."
          className="input-winnys resize-y"
        />
      </div>

      <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
        <Calendar className="h-4 w-4" />
        <span>{submitting ? 'Submitting Request...' : 'Request Catering Quote'}</span>
      </Button>
    </form>
  );
}

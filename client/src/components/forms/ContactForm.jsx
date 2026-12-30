import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../buttons/Button';

const ENQUIRY_TYPES = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'customer_support', label: 'Customer Support' },
  { value: 'mart_enquiry', label: 'Winnys Mart Supermarket Enquiry' },
  { value: 'meals_enquiry', label: "Winny's Meals Restaurant Enquiry" },
  { value: 'business_partnership', label: 'Business / Supplier Enquiry' },
];

export function ContactForm({ defaultType = 'general' }) {
  const [form, setForm] = useState({
    enquiryType: defaultType,
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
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
      setError('Please provide a valid email address.');
      return;
    }
    if (form.subject.trim().length < 3 || form.message.trim().length < 10) {
      setError('Please enter a subject and a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitContactEnquiry(form);
      setSubmittedRef(res.data?.enquiryNumber || 'RECEIVED');
      setForm({
        enquiryType: defaultType,
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setError(err.message || 'Unable to submit your enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-winnys-border bg-winnys-ivory/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-winnys-red" />
        <h3 className="mt-4 font-display text-xl font-bold text-winnys-charcoal">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-winnys-muted">
          Thank you for reaching out to WINNYS. Reference number:{' '}
          <span className="font-semibold text-winnys-charcoal">{submittedRef}</span>
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmittedRef('')}>
          Send Another Message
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
        <label htmlFor="enquiryType" className="label-winnys">Enquiry Category</label>
        <select
          id="enquiryType"
          name="enquiryType"
          value={form.enquiryType}
          onChange={handleChange}
          className="input-winnys"
        >
          {ENQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="label-winnys">Full Name *</label>
          <input
            id="contact-fullName"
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
          <label htmlFor="contact-phone" className="label-winnys">Phone Number</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 080..."
            className="input-winnys"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="label-winnys">Email Address *</label>
        <input
          id="contact-email"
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
        <label htmlFor="contact-subject" className="label-winnys">Subject *</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={form.subject}
          onChange={handleChange}
          placeholder="How can we help?"
          className="input-winnys"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="label-winnys">Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Share details of your enquiry..."
          className="input-winnys resize-y"
        />
      </div>

      <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
      </Button>
    </form>
  );
}

import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition } from '../components/common/MotionPrimitives';
import { BUSINESS_INFO } from '../config/businessConfig';

export function PrivacyPolicy() {
  useDocumentTitle({
    title: 'Privacy Policy',
    description: 'Privacy Policy for WINNYS (Winnys Mart & Winny\'s Meals).',
  });

  return (
    <PageTransition>
      <section className="section-padding bg-white">
        <div className="container-winnys max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-winnys-red">Legal</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-winnys-charcoal sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-winnys-muted">
            Provisional policy template — review with legal counsel prior to production launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-winnys-muted">
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you place an order at Winnys Mart or Winny&apos;s Meals or submit a contact or
                catering enquiry, we collect only the details necessary to fulfil your request, such
                as your name, email address, phone number, and delivery address.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                2. Payment Security
              </h2>
              <p className="mt-2">
                Online payments are processed through Paystack. WINNYS does not store debit or
                credit card numbers on our servers. All transaction verifications are performed
                securely server-side.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                3. Contact Us
              </h2>
              <p className="mt-2">
                Questions regarding data privacy may be directed to WINNYS at{' '}
                {BUSINESS_INFO.location.fullAddress}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function TermsOfService() {
  useDocumentTitle({
    title: 'Terms of Service',
    description: 'Terms of Service for WINNYS (Winnys Mart & Winny\'s Meals).',
  });

  return (
    <PageTransition>
      <section className="section-padding bg-white">
        <div className="container-winnys max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-winnys-red">Legal</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-winnys-charcoal sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-xs text-winnys-muted">
            Provisional terms template — confirm refund, delivery, and cancellation policies before
            production launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-winnys-muted">
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                1. Orders &amp; Availability
              </h2>
              <p className="mt-2">
                All supermarket products and restaurant meals are subject to current availability.
                Prices are stated in Nigerian Naira (NGN) and verified at checkout.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                2. Delivery &amp; Pickup
              </h2>
              <p className="mt-2">
                Customers may choose pickup at Winnys Plaza, Magbon Bus Stop or local delivery
                within supported Lagos delivery corridors.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                3. Catering Bookings
              </h2>
              <p className="mt-2">
                Catering and bulk soup enquiries submitted online are confirmed once WINNYS
                hospitality management issues an official written quotation and confirms booking
                terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

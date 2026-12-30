import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, Store, UtensilsCrossed } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { SectionHeader } from '../components/common/SectionHeader';
import { ContactForm } from '../components/forms/ContactForm';
import { CateringForm } from '../components/forms/CateringForm';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';
import { BUSINESS_INFO } from '../config/businessConfig';

const FORM_TABS = [
  { id: 'general', label: 'General & Support' },
  { id: 'business', label: 'Business Enquiry' },
  { id: 'catering', label: 'Catering Enquiry' },
];

export function Contact() {
  useDocumentTitle({
    title: 'Contact & Customer Support',
    description:
      "Contact WINNYS (Winnys Mart & Winny's Meals) at Winnys Plaza, Magbon Bus Stop, Agunmo / Oko-Afo Axis, Lagos, Nigeria.",
  });

  const [activeTab, setActiveTab] = useState('general');
  const { location, contacts } = BUSINESS_INFO;

  return (
    <PageTransition>
      <section className="border-b border-winnys-border bg-winnys-ivory/70 py-14 sm:py-20">
        <div className="container-winnys">
          <SectionHeader
            eyebrow="Contact WINNYS"
            title="We Are Here to Help."
            description="Reach out for product enquiries, food orders, catering requests, delivery questions, or business partnerships."
          />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Details Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-winnys-border bg-winnys-ivory/50 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-winnys-red" />
                  <div>
                    <h2 className="font-display text-base font-bold text-winnys-charcoal">
                      Location
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-winnys-muted">
                      {location.fullAddress}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        location.fullAddress
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-winnys-red hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Separate Supermarket & Restaurant Contact Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-winnys-border bg-white p-6">
                  <div className="flex items-center gap-2 text-winnys-red">
                    <Store className="h-4 w-4" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Winnys Mart (Supermarket)
                    </h3>
                  </div>
                  <div className="mt-4 space-y-2.5 text-sm text-winnys-muted">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-winnys-charcoal" />
                      <span>{contacts.martPhone || 'Official telephone pending confirmation'}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-winnys-charcoal" />
                      <span>{contacts.hoursMart}</span>
                    </p>
                  </div>
                  <div className="mt-4">
                    <WhatsAppActionLink service="mart" label="WhatsApp Winnys Mart" />
                  </div>
                </div>

                <div className="rounded-2xl border border-winnys-border bg-white p-6">
                  <div className="flex items-center gap-2 text-winnys-red">
                    <UtensilsCrossed className="h-4 w-4" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Winny&apos;s Meals (Restaurant &amp; Catering)
                    </h3>
                  </div>
                  <div className="mt-4 space-y-2.5 text-sm text-winnys-muted">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-winnys-charcoal" />
                      <span>{contacts.mealsPhone || 'Official telephone pending confirmation'}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-winnys-charcoal" />
                      <span>{contacts.hoursMeals}</span>
                    </p>
                  </div>
                  <div className="mt-4">
                    <WhatsAppActionLink service="meals" label="WhatsApp Winny's Meals" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-winnys-border bg-white p-6">
                <div className="flex items-center gap-2 text-winnys-charcoal">
                  <Mail className="h-4 w-4 text-winnys-red" />
                  <span className="font-display text-sm font-bold">Official Email</span>
                </div>
                <p className="mt-1.5 text-sm text-winnys-muted">
                  {contacts.email || 'Official email address to be configured by management'}
                </p>
              </div>
            </Reveal>

            {/* Tabbed Enquiry Forms Column */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-3xl border border-winnys-border bg-white p-6 sm:p-10 shadow-subtle">
                <div className="mb-8 flex flex-wrap gap-2 border-b border-winnys-border pb-5">
                  {FORM_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        activeTab === tab.id
                          ? 'bg-winnys-red text-white'
                          : 'bg-winnys-ivory text-winnys-charcoal hover:bg-winnys-border/60'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === 'general' && <ContactForm key="general" defaultType="customer_support" />}
                {activeTab === 'business' && (
                  <ContactForm key="business" defaultType="business_partnership" />
                )}
                {activeTab === 'catering' && <CateringForm key="catering" />}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

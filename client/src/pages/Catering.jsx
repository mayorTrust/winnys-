import React, { useState } from 'react';
import { Utensils, Building2, PartyPopper, Soup, Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { SectionHeader } from '../components/common/SectionHeader';
import { CateringForm } from '../components/forms/CateringForm';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';
import { CateringServicesIllustration } from '../assets/illustrations/WinnysIllustrations';

const PACKAGES = [
  {
    id: 'outdoor_catering',
    icon: PartyPopper,
    title: 'Outdoor Event Catering',
    description:
      'Complete meal preparation and buffet-style presentation for weddings, family celebrations, housewarmings, and community gatherings.',
    highlights: ['African & Chinese buffet options', 'Small chops & pastry trays', 'Flexible guest counts'],
  },
  {
    id: 'corporate_catering',
    icon: Building2,
    title: 'Corporate & Office Services',
    description:
      'Reliable packed meals, executive platters, and scheduled lunch deliveries for offices, meetings, trainings, and conferences.',
    highlights: ['Punctual packaging & delivery', 'Custom menu planning', 'Breakfast & lunch options'],
  },
  {
    id: 'bulk_soup',
    icon: Soup,
    title: 'Bulk Soup Orders',
    description:
      'Generous bowls and litres of freshly cooked traditional Nigerian soups prepared to your spice and protein preference.',
    highlights: ['Egusi, Efo Riro, Afang & more', 'Hygienically sealed bowls', 'Ideal for busy homes & families'],
  },
  {
    id: 'event_birthday',
    icon: Utensils,
    title: 'Birthdays & Special Requests',
    description:
      'Tailored party packs, smoky Jollof trays, grilled proteins, and freshly baked pastries for birthdays and private milestones.',
    highlights: ['Custom portioning', 'Fresh pastries & snacks', 'Pickup or Lagos delivery'],
  },
];

export function Catering() {
  useDocumentTitle({
    title: "Catering & Bulk Soup Orders — Winny's Meals",
    description:
      "Outdoor catering, corporate food services, birthday catering, and bulk soup orders by Winny's Meals in Magbon, Lagos.",
  });

  const [selectedService, setSelectedService] = useState('outdoor_catering');

  const scrollToForm = (serviceId) => {
    setSelectedService(serviceId);
    const el = document.getElementById('catering-enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageTransition>
      {/* Catering Hero */}
      <section className="relative overflow-hidden bg-winnys-charcoal py-20 sm:py-28">
        <img
          src="/images/catering-event.webp"
          alt="Event catering buffet setup with gleaming chafing dishes and freshly prepared platters"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#191919]/92 via-[#191919]/75 to-[#191919]/45"
          aria-hidden="true"
        />
        <div className="container-winnys relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-winnys-yellow px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-winnys-charcoal">
              Winny&apos;s Meals Hospitality
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Exceptional Food for Every Occasion.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              From outdoor celebrations and corporate luncheons to fresh bulk soup bowls prepared
              for your household, our kitchen brings warmth, flavour, and dependable service.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToForm('outdoor_catering')}
                className="rounded-full bg-winnys-red px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-winnys-red-dark"
              >
                Request a Catering Quote
              </button>
              <WhatsAppActionLink service="catering" label="Chat Catering Team" />
            </div>
          </div>
        </div>
      </section>

      {/* Catering Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <Reveal>
            <SectionHeader
              eyebrow="Catering Offerings"
              title="Tailored Food Services for Events, Workplaces & Homes"
              description="Select a service below to pre-fill your enquiry or tell us about your custom requirements."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PACKAGES.map((pkg, idx) => {
              const Icon = pkg.icon;
              return (
                <Reveal key={pkg.id} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-winnys-border bg-white p-7 transition-all duration-300 hover:border-winnys-red/30 hover:shadow-card">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-winnys-red-soft text-winnys-red">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-winnys-charcoal">
                      {pkg.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-winnys-muted">
                      {pkg.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs font-medium text-winnys-charcoal">
                          <Check className="h-4 w-4 text-winnys-red" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => scrollToForm(pkg.id)}
                        className="text-sm font-semibold text-winnys-red hover:underline"
                      >
                        Enquire about {pkg.title} &rarr;
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catering Enquiry Form Section */}
      <section id="catering-enquiry-form" className="section-padding bg-winnys-ivory/70">
        <div className="container-winnys">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <CateringServicesIllustration className="h-14 w-14" />
              <h2 className="mt-5 font-display text-3xl font-bold text-winnys-charcoal">
                Tell Us About Your Event or Bulk Order
              </h2>
              <p className="mt-4 text-base leading-relaxed text-winnys-muted">
                Share your preferred date, guest count or soup quantity, and menu preferences. Our
                catering coordinators review every request and respond with clear options.
              </p>

              <div className="mt-8 rounded-2xl border border-winnys-border bg-white p-6">
                <p className="font-display text-sm font-bold text-winnys-charcoal">
                  Prefer a direct conversation?
                </p>
                <p className="mt-1.5 text-sm text-winnys-muted">
                  Send a prefilled WhatsApp message directly to our hospitality desk.
                </p>
                <div className="mt-4">
                  <WhatsAppActionLink service="catering" label="WhatsApp Catering Desk" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-3xl border border-winnys-border bg-white p-6 sm:p-10 shadow-subtle">
                <CateringForm key={selectedService} defaultService={selectedService} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import React from 'react';
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles, Clock } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/buttons/Button';
import { BUSINESS_INFO } from '../config/businessConfig';
import {
  GroceryShoppingIllustration,
  RestaurantDiningIllustration,
} from '../assets/illustrations/WinnysIllustrations';

const CORE_VALUES = [
  {
    icon: Sparkles,
    title: 'Quality & Freshness',
    text: 'Maintaining high standards across every retail aisle and every kitchen dish prepared for our guests.',
  },
  {
    icon: Clock,
    title: 'Everyday Convenience',
    text: 'Bringing daily supermarket shopping and satisfying food services together in one accessible location.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability & Fairness',
    text: 'Delivering transparent pricing, consistent availability, and dependable service customers can trust.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    text: 'Treating every shopper, diner, and catering client with courtesy, care, and respect.',
  },
];

export function About() {
  useDocumentTitle({
    title: 'About WINNYS',
    description:
      "Learn about WINNYS — home to Winnys Mart supermarket and Winny's Meals restaurant & catering at Winnys Plaza, Magbon, Lagos.",
  });

  return (
    <PageTransition>
      {/* Page Hero */}
      <section className="border-b border-winnys-border bg-winnys-ivory/70 py-16 sm:py-24">
        <div className="container-winnys">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="About WINNYS"
                title="A Modern Destination for Retail Shopping and Hospitality."
                description="Located at Winnys Plaza, Magbon Bus Stop along the Agunmo / Oko-Afo axis in Lagos, WINNYS unites everyday supermarket convenience with satisfying culinary experiences."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/mart" variant="primary">
                  <span>Explore Winnys Mart</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/meals" variant="secondary">
                  <span>Discover Winny&apos;s Meals</span>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-white shadow-card">
                <img
                  src="/images/brand-intro.webp"
                  alt="Everyday groceries and freshly prepared food representing WINNYS"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Business Overview & Editable Profile Section */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-winnys-charcoal sm:text-3xl">
                Company Profile &amp; Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-winnys-muted">
                WINNYS operates as a customer-focused Nigerian retail and hospitality brand serving
                residents, families, and businesses around {BUSINESS_INFO.location.landmark},{' '}
                {BUSINESS_INFO.location.axis}, Lagos.
              </p>
              <div className="mt-6 rounded-2xl border border-dashed border-winnys-border bg-winnys-ivory/50 p-5 text-xs leading-relaxed text-winnys-muted">
                <strong className="font-semibold text-winnys-charcoal">
                  Editable Management Placeholder:
                </strong>{' '}
                Official founding story, leadership profile, and formal company milestones have
                intentionally been left unfabricated and can be inserted here once supplied by
                WINNYS management.
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-winnys-border bg-white p-7 shadow-subtle">
                <GroceryShoppingIllustration className="h-12 w-12" />
                <h3 className="mt-5 font-display text-xl font-bold text-winnys-charcoal">
                  Winnys Mart
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-winnys-muted">
                  Our retail and supermarket division dedicated to stocking everyday groceries,
                  beverages, snacks, household essentials, personal care products, food supplies,
                  and frozen foods in a clean, organized shopping environment.
                </p>
              </div>

              <div className="rounded-2xl border border-winnys-border bg-white p-7 shadow-subtle">
                <RestaurantDiningIllustration className="h-12 w-12" />
                <h3 className="mt-5 font-display text-xl font-bold text-winnys-charcoal">
                  Winny&apos;s Meals
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-winnys-muted">
                  Our food-service and hospitality division offering African cuisine, Chinese
                  cuisine, breakfast, snacks, and pastries across dine-in, takeaway, delivery,
                  outdoor catering, bulk soup orders, and corporate events.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-winnys-ivory/70">
        <div className="container-winnys">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-winnys-border bg-white p-8 sm:p-10">
                <span className="inline-block rounded-full bg-winnys-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-winnys-red">
                  Our Mission
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-winnys-charcoal">
                  Making Quality Shopping &amp; Dining Effortlessly Accessible
                </h3>
                <p className="mt-3 text-base leading-relaxed text-winnys-muted">
                  To provide households and guests with dependable everyday products, freshly
                  prepared meals, and attentive hospitality that save time without compromising on
                  quality or affordability.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-winnys-border bg-white p-8 sm:p-10">
                <span className="inline-block rounded-full bg-winnys-yellow-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-winnys-charcoal">
                  Our Vision
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-winnys-charcoal">
                  A Trusted Everyday Retail &amp; Hospitality Destination
                </h3>
                <p className="mt-3 text-base leading-relaxed text-winnys-muted">
                  To grow as a welcoming, modern community destination recognised for freshness,
                  consistency, cleanliness, and genuine customer satisfaction across retail and
                  food services.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <Reveal>
            <SectionHeader
              eyebrow="Core Values"
              title="The Principles Behind Everything We Do"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-winnys-border bg-white p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-winnys-red-soft text-winnys-red">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-winnys-charcoal">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-winnys-muted">{val.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Commitment */}
      <section className="section-padding bg-winnys-charcoal text-white">
        <div className="container-winnys text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-winnys-yellow">
              Customer Commitment
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              Dedicated to Cleanliness, Consistency, and Warm Service.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
              Have a question, feedback, or a special order request? Our team at Winnys Plaza is
              ready to help.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Button to="/contact" variant="primary" size="lg">
                <span>Contact WINNYS</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

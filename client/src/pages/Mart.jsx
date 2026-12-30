import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ShoppingBasket, Truck, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { SectionHeader, SampleCatalogueBanner } from '../components/common/SectionHeader';
import { Button } from '../components/buttons/Button';
import { ProductCard } from '../components/cards/ProductCard';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';

const CATEGORY_CARDS = [
  { name: 'Groceries', image: '/images/prod-rice.webp', desc: 'Rice, grains, cooking oils & fresh produce' },
  { name: 'Beverages', image: '/images/prod-beverages.webp', desc: 'Juices, bottled water & chilled refreshments' },
  { name: 'Snacks', image: '/images/prod-snacks.webp', desc: 'Chips, biscuits, nuts & quick treats' },
  { name: 'Household Essentials', image: '/images/prod-household.webp', desc: 'Cleaning, laundry & everyday home care' },
  { name: 'Personal Care', image: '/images/prod-personalcare.webp', desc: 'Bath, body & daily hygiene products' },
  { name: 'Frozen Foods', image: '/images/prod-frozen.webp', desc: 'Poultry, seafood & cold-stored proteins' },
];

export function Mart() {
  useDocumentTitle({
    title: 'Winnys Mart — Supermarket in Magbon, Lagos',
    description:
      'Shop groceries, beverages, snacks, household essentials, personal care, and frozen foods at Winnys Mart, Winnys Plaza, Magbon, Lagos.',
  });

  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProducts({ featured: 'true', limit: 8 })
      .then((res) => setFeatured(res.data || []))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      {/* Mart Hero */}
      <section className="relative overflow-hidden bg-winnys-charcoal py-16 sm:py-24">
        <img
          src="/images/mart-division.webp"
          alt="Clean modern aisles inside Winnys Mart supermarket"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#181818]/92 via-[#181818]/75 to-[#181818]/35"
          aria-hidden="true"
        />
        <div className="container-winnys relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-winnys-red px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <ShoppingBasket className="h-3.5 w-3.5" />
              Winnys Mart Supermarket
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Everything You Need, All in One Place.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Quality everyday groceries, beverages, household essentials, personal care, and frozen
              foods at Winnys Plaza, Magbon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/mart/products" variant="primary" size="lg">
                <Search className="h-4 w-4" />
                <span>Browse All Products</span>
              </Button>
              <WhatsAppActionLink service="mart" label="Enquire via WhatsApp" />
            </div>
          </div>
        </div>
      </section>

      {/* Value Strip */}
      <section className="border-b border-winnys-border bg-white py-6">
        <div className="container-winnys grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-sm">
            <ShoppingBasket className="h-5 w-5 text-winnys-red shrink-0" />
            <span className="font-medium text-winnys-charcoal">Curated Everyday Essentials</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Truck className="h-5 w-5 text-winnys-red shrink-0" />
            <span className="font-medium text-winnys-charcoal">Magbon Pickup &amp; Local Delivery</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <ShieldCheck className="h-5 w-5 text-winnys-red shrink-0" />
            <span className="font-medium text-winnys-charcoal">Secure Paystack Checkout</span>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Departments"
              title="Shop by Category"
              description="Explore organized supermarket aisles tailored to everyday home shopping."
            />
            <Button to="/mart/products" variant="outline">
              <span>Full Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_CARDS.map((cat, idx) => (
              <Reveal key={cat.name} delay={idx * 0.04}>
                <Link
                  to={`/mart/products?category=${encodeURIComponent(cat.name)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-winnys-border bg-white p-4 transition-all duration-300 hover:border-winnys-red/30 hover:shadow-card"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-xl bg-winnys-ivory object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-winnys-charcoal group-hover:text-winnys-red transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-winnys-muted line-clamp-2">
                      {cat.desc}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-winnys-muted transition-transform group-hover:translate-x-1 group-hover:text-winnys-red" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Mart Products */}
      <section className="section-padding bg-winnys-ivory/60">
        <div className="container-winnys">
          <SectionHeader
            eyebrow="Featured Selection"
            title="Popular Everyday Picks"
            description="Add items directly to your shopping cart for seamless pickup or delivery."
          />

          <SampleCatalogueBanner division="supermarket products" className="mt-6" />

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-white" />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Button to="/mart/products" variant="primary" size="lg">
              <span>Explore Complete Mart Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

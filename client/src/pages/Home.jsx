import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Navigation,
  Phone,
  Clock,
  Check,
  ShoppingBasket,
  UtensilsCrossed,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { BUSINESS_INFO, MART_CATEGORIES } from '../config/businessConfig';
import { Button } from '../components/buttons/Button';
import { SectionHeader, SampleCatalogueBanner } from '../components/common/SectionHeader';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';
import { Reveal, PageTransition, WINNYS_EASE } from '../components/common/MotionPrimitives';
import { ProductCard } from '../components/cards/ProductCard';
import {
  GroceryShoppingIllustration,
  FreshProduceIllustration,
  FoodDeliveryIllustration,
  RestaurantDiningIllustration,
  ShoppingConvenienceIllustration,
  CateringServicesIllustration,
} from '../assets/illustrations/WinnysIllustrations';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Quality and Freshness',
    description:
      'Carefully selected everyday products and freshly prepared meals crafted with clean, dependable ingredients.',
    Illustration: FreshProduceIllustration,
  },
  {
    title: 'Everyday Convenience',
    description:
      'Shop your household essentials and pick up or order satisfying meals together at Winnys Plaza, Magbon.',
    Illustration: ShoppingConvenienceIllustration,
  },
  {
    title: 'Variety and Choice',
    description:
      'From groceries and beverages to African dishes, Chinese cuisine, breakfast, and pastries — all in one destination.',
    Illustration: GroceryShoppingIllustration,
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Attentive, respectful hospitality designed to make every visit, takeaway, and delivery smooth and reliable.',
    Illustration: FoodDeliveryIllustration,
  },
];

const FOOD_GALLERY = [
  {
    title: 'African Cuisine',
    subtitle: 'Smoky Jollof, rich soups & grilled classics',
    image: '/images/food-african.webp',
    category: 'African Cuisine',
  },
  {
    title: 'Chinese Cuisine',
    subtitle: 'Wok-fried rice, stir-fried noodles & glazed mains',
    image: '/images/food-chinese.webp',
    category: 'Chinese Cuisine',
  },
  {
    title: 'Breakfast',
    subtitle: 'Hearty morning plates, pancakes & fresh brews',
    image: '/images/food-breakfast.webp',
    category: 'Breakfast',
  },
  {
    title: 'Snacks & Pastries',
    subtitle: 'Oven-fresh meat pies, sausage rolls & small chops',
    image: '/images/food-pastries.webp',
    category: 'Pastries',
  },
];

const CATERING_SERVICES = [
  'Outdoor catering for celebrations & gatherings',
  'Corporate catering for meetings & office lunches',
  'Birthday and event food services',
  'Bulk soup orders prepared fresh to specification',
];

export function Home() {
  useDocumentTitle({
    title: 'Everyday Essentials & Exceptional Dining in Magbon, Lagos',
    description:
      "WINNYS combines Winnys Mart supermarket and Winny's Meals restaurant & catering at Winnys Plaza, Magbon Bus Stop, Lagos, Nigeria.",
  });

  const prefersReduced = useReducedMotion();
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    let active = true;
    setLoadingProducts(true);
    api
      .getProducts({
        category: selectedCategory === 'All' ? '' : selectedCategory,
        limit: 8,
      })
      .then((res) => {
        if (active) setProducts(res.data || []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoadingProducts(false);
      });
    return () => {
      active = false;
    };
  }, [selectedCategory]);

  const { location, contacts } = BUSINESS_INFO;
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.fullAddress
  )}`;

  return (
    <PageTransition>
      {/* =====================================================================
          SECTION 1 — HERO (Full-width photographic hero with refined motion)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-winnys-charcoal">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.07 }}
          animate={prefersReduced ? undefined : { scale: 1 }}
          transition={{ duration: 1.4, ease: WINNYS_EASE }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-supermarket.webp"
            alt="Modern supermarket interior with neatly arranged fresh groceries and sunlit retail shelves"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#181818]/90 via-[#181818]/70 to-[#181818]/30"
            aria-hidden="true"
          />
        </motion.div>

        <div className="container-winnys relative z-10 flex min-h-[580px] items-center py-20 sm:min-h-[640px] lg:min-h-[700px]">
          <div className="max-w-2xl">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: WINNYS_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-xs"
            >
              <span className="h-2 w-2 rounded-full bg-winnys-yellow" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Welcome to WINNYS
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.1, ease: WINNYS_EASE }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Everyday Essentials.
              <br />
              <span className="text-winnys-yellow">Exceptional</span> Experiences.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.2, ease: WINNYS_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Discover quality shopping, delicious meals and everyday convenience, all in one place.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.3, ease: WINNYS_EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Button to="/mart" variant="primary" size="lg">
                <span>EXPLORE WINNYS MART</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/meals" variant="secondary" size="lg">
                <span>DISCOVER WINNY&apos;S MEALS</span>
              </Button>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.56, delay: 0.42 }}
              className="mt-7 text-xs font-medium tracking-wide text-white/70 sm:text-sm"
            >
              Shopping, dining and convenience brought closer to you — Winnys Plaza, Magbon, Lagos.
            </motion.p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — BRAND INTRODUCTION (Editorial Split Layout)
         ===================================================================== */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="About WINNYS"
                title="More Than Shopping. More Than Meals."
                description="WINNYS brings everyday shopping and food experiences together, making quality products and delicious meals more convenient to access."
              />
              <p className="mt-5 text-base leading-relaxed text-winnys-muted">
                Situated at Winnys Plaza, Magbon Bus Stop along the Agunmo / Oko-Afo axis in Lagos,
                WINNYS serves households, families, and professionals through two integrated
                destinations — <strong className="text-winnys-charcoal">Winnys Mart</strong> for
                supermarket essentials and <strong className="text-winnys-charcoal">Winny&apos;s Meals</strong>{' '}
                for freshly prepared dining, takeaway, delivery, and event catering.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/about" variant="outline" size="md">
                  <span>Learn More About WINNYS</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-winnys-ivory shadow-card">
                <img
                  src="/images/brand-intro.webp"
                  alt="Fresh groceries and a freshly plated culinary meal representing Winnys Mart and Winny's Meals"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/95 px-5 py-3.5 backdrop-blur-xs shadow-subtle">
                  <div>
                    <p className="font-display text-sm font-bold text-winnys-charcoal">
                      Winnys Plaza, Magbon
                    </p>
                    <p className="text-xs text-winnys-muted">Retail Supermarket &amp; Hospitality</p>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-winnys-red" aria-hidden="true" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — OUR BUSINESSES (Winnys Mart & Winny's Meals)
         ===================================================================== */}
      <section className="section-padding bg-winnys-ivory/70">
        <div className="container-winnys space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Our Businesses"
              title="Two Distinct Experiences. One Trusted Destination."
              align="center"
            />
          </Reveal>

          {/* Business One: WINNYS MART */}
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-winnys-border bg-white shadow-subtle">
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="order-2 p-8 sm:p-10 lg:order-1 lg:col-span-6 lg:p-14">
                  <div className="flex items-center gap-3">
                    <GroceryShoppingIllustration className="h-12 w-12" />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-winnys-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-winnys-red">
                      <ShoppingBasket className="h-3.5 w-3.5" />
                      Winnys Mart
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-winnys-charcoal sm:text-3xl">
                    Everything You Need, All in One Place.
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-winnys-muted">
                    Discover everyday groceries, household essentials and a convenient shopping
                    experience at Winnys Mart. Browse curated staples, beverages, snacks, personal
                    care, and frozen foods.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Groceries', 'Beverages', 'Snacks', 'Household', 'Personal Care', 'Frozen Foods'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-winnys-border bg-winnys-ivory/60 px-3 py-1 text-xs font-medium text-winnys-charcoal"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-8">
                    <Button to="/mart" variant="primary" size="lg">
                      <span>Explore Winnys Mart</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-6 h-full">
                  <div className="h-full overflow-hidden bg-winnys-ivory">
                    <img
                      src="/images/mart-division.webp"
                      alt="Clean modern supermarket aisle stocked with fresh produce and everyday groceries"
                      loading="lazy"
                      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Business Two: WINNY'S MEALS */}
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-winnys-border bg-white shadow-subtle">
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="lg:col-span-6 h-full">
                  <div className="h-full overflow-hidden bg-winnys-ivory">
                    <img
                      src="/images/meals-division.webp"
                      alt="Freshly served Nigerian Jollof rice, grilled spiced chicken, fried plantain and salad"
                      loading="lazy"
                      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-6 lg:p-14">
                  <div className="flex items-center gap-3">
                    <RestaurantDiningIllustration className="h-12 w-12" />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-winnys-yellow-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-winnys-charcoal">
                      <UtensilsCrossed className="h-3.5 w-3.5 text-winnys-red" />
                      Winny&apos;s Meals
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-winnys-charcoal sm:text-3xl">
                    Good Food. Memorable Moments.
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-winnys-muted">
                    Discover satisfying meals, African and Chinese cuisine, snacks and convenient
                    food services — available for dine-in, takeaway, delivery, bulk soup orders,
                    and event catering.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['African Cuisine', 'Chinese Cuisine', 'Breakfast', 'Pastries', 'Dine-In', 'Delivery'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-winnys-border bg-winnys-ivory/60 px-3 py-1 text-xs font-medium text-winnys-charcoal"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-8">
                    <Button to="/meals" variant="secondary" size="lg">
                      <span>Explore Winny&apos;s Meals</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — WHY CHOOSE WINNYS?
         ===================================================================== */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <Reveal>
            <SectionHeader
              eyebrow="Why Choose WINNYS"
              title="Built Around Everyday Quality and Care."
              description="Everything we offer at Winnys Mart and Winny's Meals centres on reliable standards and genuine convenience."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const IconComp = item.Illustration;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-winnys-border bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-winnys-red/25 hover:shadow-card">
                    <IconComp className="h-14 w-14" />
                    <h3 className="mt-6 font-display text-lg font-bold text-winnys-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-winnys-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — FEATURED PRODUCTS (Live Filterable Winnys Mart Showcase)
         ===================================================================== */}
      <section className="section-padding bg-winnys-ivory/60">
        <div className="container-winnys">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Winnys Mart"
                title="Featured Supermarket Products"
                description="Browse everyday groceries, drinks, snacks, household care, and frozen essentials."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Button to="/mart/products" variant="outline">
                <span>View Full Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <SampleCatalogueBanner division="supermarket products" className="mt-6" />

          {/* Functional Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter featured products by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {MART_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? 'bg-winnys-red text-white shadow-subtle'
                      : 'border border-winnys-border bg-white text-winnys-charcoal hover:border-winnys-red/40 hover:text-winnys-red'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {loadingProducts ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl border border-winnys-border bg-white"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-winnys-border bg-white p-10 text-center text-sm text-winnys-muted">
              No products available in this category right now.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 — FOOD EXPERIENCE (Discover Something Delicious)
         ===================================================================== */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Winny's Meals"
                title="Discover Something Delicious."
                description="Explore freshly prepared African dishes, Chinese favourites, morning breakfasts, and oven-warm pastries."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Button to="/meals" variant="primary">
                <span>View Full Menu</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOOD_GALLERY.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <Link
                  to={`/meals?category=${encodeURIComponent(item.category)}`}
                  className="group relative block overflow-hidden rounded-2xl bg-winnys-charcoal shadow-subtle"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="inline-block rounded-full bg-winnys-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-winnys-charcoal">
                      Winny&apos;s Meals
                    </span>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 — CATERING (Exceptional Food for Every Occasion)
         ===================================================================== */}
      <section className="section-padding bg-winnys-ivory/70">
        <div className="container-winnys">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-winnys-border bg-white shadow-card">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative lg:col-span-6">
                  <img
                    src="/images/catering-event.webp"
                    alt="Upscale corporate and outdoor catering buffet presentation"
                    loading="lazy"
                    className="h-full min-h-[280px] w-full object-cover"
                  />
                </div>
                <div className="p-8 sm:p-10 lg:col-span-6 lg:p-14">
                  <CateringServicesIllustration className="h-14 w-14" />
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-winnys-red">
                    Catering &amp; Bulk Orders
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-winnys-charcoal sm:text-4xl">
                    Exceptional Food for Every Occasion.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-winnys-muted">
                    Whether you are hosting an outdoor celebration, feeding a corporate team, or
                    ordering bowls of fresh homemade Nigerian soups in bulk, Winny&apos;s Meals
                    delivers dependable flavour and tidy presentation.
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {CATERING_SERVICES.map((svc) => (
                      <li key={svc} className="flex items-start gap-2.5 text-sm text-winnys-charcoal">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-winnys-red-soft text-winnys-red">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to="/catering" variant="primary" size="lg">
                      <span>Request Catering Enquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <WhatsAppActionLink service="catering" label="WhatsApp Catering" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8 — LOCATION (Find WINNYS Near You — Magbon, Lagos)
         ===================================================================== */}
      <section className="section-padding bg-white">
        <div className="container-winnys">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Location"
                title="Find WINNYS Near You."
                description="Visit Winnys Mart and Winny's Meals conveniently located along the Magbon / Oko-Afo corridor in Lagos."
              />

              <div className="mt-8 space-y-4 rounded-2xl border border-winnys-border bg-winnys-ivory/50 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-winnys-red" />
                  <div>
                    <p className="text-sm font-semibold text-winnys-charcoal">Business Address</p>
                    <p className="mt-0.5 text-sm text-winnys-muted">{location.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-winnys-red" />
                  <div>
                    <p className="text-sm font-semibold text-winnys-charcoal">Telephone</p>
                    <p className="mt-0.5 text-sm text-winnys-muted">
                      {contacts.martPhone || 'Official line to be confirmed by WINNYS management'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-winnys-red" />
                  <div>
                    <p className="text-sm font-semibold text-winnys-charcoal">Opening Hours</p>
                    <p className="mt-0.5 text-sm text-winnys-muted">{contacts.hoursMart}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </Button>
                <WhatsAppActionLink service="general" label="WhatsApp Directions" />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-winnys-border bg-winnys-ivory shadow-subtle">
                <iframe
                  title="Map of Winnys Plaza, Magbon Bus Stop, Lagos, Nigeria"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${location.lng - 0.025}%2C${location.lat - 0.018}%2C${location.lng + 0.025}%2C${location.lat + 0.018}&layer=mapnik&marker=${location.lat}%2C${location.lng}`}
                  className="h-[360px] w-full sm:h-[420px]"
                  loading="lazy"
                />
                {!location.pinVerified && (
                  <div className="border-t border-winnys-border bg-winnys-ivory px-4 py-2.5 text-xs text-winnys-muted">
                    Provisional Magbon / Oko-Afo map pin — verify exact Winnys Plaza GPS
                    coordinates in <code className="font-mono">client/.env</code> prior to launch.
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9 — FINAL CTA
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-winnys">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-winnys-red px-8 py-14 text-center text-white sm:px-14 sm:py-20 shadow-elevated">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-winnys-yellow/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-white/10"
                aria-hidden="true"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Your WINNYS Experience Starts Here.
                </h2>
                <p className="mt-4 text-base text-white/90 sm:text-lg">
                  Explore our shopping and food services today.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
                  <Button to="/mart" variant="secondary" size="lg">
                    <span>Explore Our Businesses</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button to="/contact" variant="outline-light" size="lg">
                    <span>Contact WINNYS</span>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

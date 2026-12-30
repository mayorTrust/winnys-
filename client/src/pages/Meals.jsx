import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ShoppingBag, UtensilsCrossed, ArrowRight, X } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { MEALS_CATEGORIES } from '../config/businessConfig';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../utils/formatCurrency';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { SectionHeader, SampleCatalogueBanner } from '../components/common/SectionHeader';
import { MealCard } from '../components/cards/MealCard';
import { Button } from '../components/buttons/Button';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';

export function Meals() {
  useDocumentTitle({
    title: "Winny's Meals — Restaurant in Magbon, Lagos",
    description:
      "Order African cuisine, Chinese cuisine, breakfast, snacks, and pastries from Winny's Meals at Winnys Plaza, Magbon, Lagos. Dine-in, takeaway, delivery & catering.",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const { mealItems, itemCount, subtotal } = useCart();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [search, setSearch] = useState('');
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      api
        .getMenuItems({
          category: category === 'All' ? '' : category,
          search: search.trim(),
        })
        .then((res) => {
          if (active) setMenu(res.data || []);
        })
        .catch(() => {
          if (active) setMenu([]);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, search]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <PageTransition>
      {/* Restaurant Hero */}
      <section className="relative overflow-hidden bg-winnys-charcoal py-16 sm:py-24">
        <img
          src="/images/meals-division.webp"
          alt="Freshly served Nigerian Jollof rice, grilled spiced chicken, and plantain at Winny's Meals"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#181818]/92 via-[#181818]/75 to-[#181818]/35"
          aria-hidden="true"
        />
        <div className="container-winnys relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-winnys-yellow px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-winnys-charcoal">
              <UtensilsCrossed className="h-3.5 w-3.5 text-winnys-red" />
              Winny&apos;s Meals Restaurant
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Delicious Moments Start Here.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Enjoy freshly prepared African and Chinese dishes, hearty breakfasts, snacks, and
              oven-warm pastries — available for dine-in, takeaway, and delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#meals-menu"
                className="inline-flex items-center gap-2 rounded-full bg-winnys-red px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-winnys-red-dark"
              >
                <span>Order From Our Menu</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Button to="/catering" variant="outline-light" size="lg">
                <span>Catering &amp; Bulk Soups</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="meals-menu" className="section-padding bg-white">
        <div className="container-winnys">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Our Menu"
              title="Freshly Prepared Dishes & Pastries"
              description="Choose your favourites for takeaway, dine-in, or doorstep delivery."
            />
            {itemCount > 0 && (
              <Link
                to="/cart"
                className="inline-flex items-center gap-3 rounded-2xl border border-winnys-red/30 bg-winnys-red-soft px-5 py-3 text-sm font-semibold text-winnys-charcoal transition-colors hover:bg-winnys-red hover:text-white"
              >
                <ShoppingBag className="h-4 w-4 text-winnys-red group-hover:text-white" />
                <span>
                  Order Summary: {mealItems.reduce((s, i) => s + i.quantity, 0)} meal(s) ·{' '}
                  {formatNaira(subtotal)}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <SampleCatalogueBanner division="restaurant menu items" className="mt-6" />

          {/* Search & Category Tabs */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {MEALS_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    category === cat
                      ? 'bg-winnys-red text-white shadow-subtle'
                      : 'border border-winnys-border bg-white text-winnys-charcoal hover:border-winnys-red/40 hover:text-winnys-red'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-winnys-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search meals or pastries..."
                aria-label="Search menu"
                className="input-winnys pl-10 pr-9"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-winnys-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Menu Grid */}
          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 animate-pulse rounded-2xl bg-winnys-ivory" />
              ))}
            </div>
          ) : menu.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-winnys-border bg-winnys-ivory/40 p-12 text-center">
              <p className="font-display text-lg font-bold text-winnys-charcoal">
                No meals matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  handleCategoryChange('All');
                }}
                className="mt-4 rounded-full bg-winnys-red px-5 py-2 text-xs font-semibold text-white"
              >
                Show All Menu Items
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menu.map((meal) => (
                <MealCard key={meal._id} meal={meal} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Catering & Bulk Soups Callout */}
      <section className="section-padding bg-winnys-ivory/70">
        <div className="container-winnys">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-winnys-border bg-white p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="text-xs font-bold uppercase tracking-widest text-winnys-red">
                  Events &amp; Bulk Orders
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-winnys-charcoal sm:text-3xl">
                  Planning an Event or Bulk Soup Order?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-winnys-muted sm:text-base">
                  We cater corporate lunches, outdoor parties, birthdays, and prepare fresh family
                  bowls of Nigerian soups on request.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/catering" variant="primary" size="lg">
                  <span>Request Catering Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <WhatsAppActionLink service="meals" label="WhatsApp Restaurant" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

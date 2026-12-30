import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, Menu, X, ArrowRight, UtensilsCrossed, Store } from 'lucide-react';
import { WinnysLogo } from '../../assets/icons/WinnysLogo';
import { useCart } from '../../context/CartContext';
import { api } from '../../services/api';
import { formatNaira } from '../../utils/formatCurrency';
import { WINNYS_EASE } from '../common/MotionPrimitives';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/mart', label: 'Winnys Mart' },
  { to: '/meals', label: "Winny's Meals" },
  { to: '/catering', label: 'Catering' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ products: [], meals: [] });
  const [searching, setSearching] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery('');
      setSearchResults({ products: [], meals: [] });
    }
  }, [searchOpen]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults({ products: [], meals: [] });
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const [prodRes, mealRes] = await Promise.all([
          api.getProducts({ search: q, limit: 4 }),
          api.getMenuItems({ search: q }),
        ]);
        setSearchResults({
          products: (prodRes.data || []).slice(0, 4),
          meals: (mealRes.data || []).slice(0, 4),
        });
      } catch {
        setSearchResults({ products: [], meals: [] });
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/mart/products?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'border-b border-winnys-border shadow-subtle' : 'border-b border-transparent'
        }`}
      >
        <div className="container-winnys flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="WINNYS Homepage" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-winnys-red rounded-xl">
            <WinnysLogo showSubtitle />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                    isActive
                      ? 'text-winnys-red font-semibold'
                      : 'text-winnys-charcoal hover:text-winnys-red hover:bg-winnys-ivory/70'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.25, ease: WINNYS_EASE }}
                        className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-winnys-red"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Utility & Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products and meals"
              className="flex h-10 w-10 items-center justify-center rounded-full text-winnys-charcoal transition-colors hover:bg-winnys-ivory hover:text-winnys-red focus:outline-none focus-visible:ring-2 focus-visible:ring-winnys-red"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/cart"
              aria-label={`Shopping cart with ${itemCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-winnys-charcoal transition-colors hover:bg-winnys-ivory hover:text-winnys-red focus:outline-none focus-visible:ring-2 focus-visible:ring-winnys-red"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-winnys-red px-1 text-[11px] font-bold text-white"
                >
                  {itemCount}
                </motion.span>
              )}
            </Link>

            <Link
              to="/meals"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-winnys-red px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-winnys-red-dark shadow-subtle"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-winnys-border text-winnys-charcoal transition-colors hover:bg-winnys-ivory lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-winnys-charcoal/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: WINNYS_EASE }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-elevated"
            >
              <div className="flex h-20 items-center justify-between border-b border-winnys-border px-5">
                <WinnysLogo showSubtitle />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-winnys-charcoal hover:bg-winnys-ivory"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-1.5">
                  {NAV_LINKS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-winnys-red-soft text-winnys-red font-semibold'
                              : 'text-winnys-charcoal hover:bg-winnys-ivory'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 opacity-50" />
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-3 border-t border-winnys-border pt-6">
                  <Link
                    to="/mart/products"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-winnys-red px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Store className="h-4 w-4" />
                    <span>Shop Winnys Mart</span>
                  </Link>
                  <Link
                    to="/meals"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-winnys-yellow px-5 py-3 text-sm font-semibold text-winnys-charcoal"
                  >
                    <UtensilsCrossed className="h-4 w-4" />
                    <span>Order Winny&apos;s Meals</span>
                  </Link>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Search Overlay Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-winnys-charcoal/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: WINNYS_EASE }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-winnys-border bg-white shadow-elevated"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-winnys-border px-4">
                <Search className="h-5 w-5 text-winnys-muted" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Winnys Mart products or Winny's Meals..."
                  className="w-full px-3.5 py-4 text-base text-winnys-charcoal placeholder:text-winnys-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-lg p-1.5 text-winnys-muted hover:bg-winnys-ivory hover:text-winnys-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>

              <div className="max-h-96 overflow-y-auto p-4">
                {!searchQuery.trim() ? (
                  <div className="py-4 text-center text-sm text-winnys-muted">
                    Try searching for <span className="font-medium text-winnys-charcoal">Rice</span>,{' '}
                    <span className="font-medium text-winnys-charcoal">Jollof</span>,{' '}
                    <span className="font-medium text-winnys-charcoal">Chinese</span>, or{' '}
                    <span className="font-medium text-winnys-charcoal">Beverages</span>.
                  </div>
                ) : searching ? (
                  <div className="py-6 text-center text-sm text-winnys-muted">Searching WINNYS...</div>
                ) : searchResults.products.length === 0 && searchResults.meals.length === 0 ? (
                  <div className="py-6 text-center text-sm text-winnys-muted">
                    No matching products or meals found for &ldquo;{searchQuery}&rdquo;.
                  </div>
                ) : (
                  <div className="space-y-5">
                    {searchResults.products.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-winnys-red">
                          Winnys Mart Products
                        </p>
                        <div className="space-y-1.5">
                          {searchResults.products.map((p) => (
                            <Link
                              key={p._id}
                              to={`/mart/products/${p.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between rounded-xl p-2 hover:bg-winnys-ivory"
                            >
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.thumbnail}
                                  alt={p.name}
                                  className="h-11 w-11 rounded-lg object-cover bg-winnys-ivory"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-winnys-charcoal">{p.name}</p>
                                  <p className="text-xs text-winnys-muted">{p.categoryName}</p>
                                </div>
                              </div>
                              <span className="text-sm font-semibold text-winnys-charcoal">
                                {formatNaira(p.price)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.meals.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-winnys-red">
                          Winny&apos;s Meals Menu
                        </p>
                        <div className="space-y-1.5">
                          {searchResults.meals.map((m) => (
                            <Link
                              key={m._id}
                              to={`/meals?category=${encodeURIComponent(m.categoryName)}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between rounded-xl p-2 hover:bg-winnys-ivory"
                            >
                              <div className="flex items-center gap-3">
                                <img
                                  src={m.image}
                                  alt={m.name}
                                  className="h-11 w-11 rounded-lg object-cover bg-winnys-ivory"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-winnys-charcoal">{m.name}</p>
                                  <p className="text-xs text-winnys-muted">{m.categoryName}</p>
                                </div>
                              </div>
                              <span className="text-sm font-semibold text-winnys-charcoal">
                                {formatNaira(m.price)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

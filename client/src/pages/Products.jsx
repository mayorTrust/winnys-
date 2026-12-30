import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { MART_CATEGORIES } from '../config/businessConfig';
import { PageTransition } from '../components/common/MotionPrimitives';
import { SectionHeader, SampleCatalogueBanner } from '../components/common/SectionHeader';
import { ProductCard } from '../components/cards/ProductCard';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'newest', label: 'Newest Arrivals' },
];

export function Products() {
  useDocumentTitle({
    title: 'Product Catalogue — Winnys Mart',
    description:
      'Search and filter groceries, beverages, snacks, household essentials, personal care, and frozen foods at Winnys Mart.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramSearch = searchParams.get('search');
    if (paramCat) setCategory(paramCat);
    if (paramSearch !== null) setSearch(paramSearch);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      api
        .getProducts({
          search: search.trim(),
          category: category === 'All' ? '' : category,
          sort,
          inStock: inStockOnly ? 'true' : '',
          limit: 60,
        })
        .then((res) => {
          if (active) {
            setProducts(res.data || []);
            setTotal(res.pagination?.total || (res.data || []).length);
          }
        })
        .catch(() => {
          if (active) {
            setProducts([]);
            setTotal(0);
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, category, sort, inStockOnly]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <PageTransition>
      <section className="border-b border-winnys-border bg-winnys-ivory/70 py-12 sm:py-16">
        <div className="container-winnys">
          <SectionHeader
            eyebrow="Winnys Mart Catalogue"
            title="Shop Everyday Products"
            description="Search, filter by department, and add quality essentials to your basket."
          />
          <SampleCatalogueBanner division="supermarket products" className="mt-6" />
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-white">
        <div className="container-winnys">
          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-4 rounded-2xl border border-winnys-border bg-winnys-ivory/40 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-winnys-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search groceries, drinks, frozen foods..."
                aria-label="Search products"
                className="input-winnys pl-10 pr-9"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-winnys-muted hover:text-winnys-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-winnys-border bg-white px-3.5 py-2.5 text-xs font-medium text-winnys-charcoal">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-winnys-red"
                />
                <span>In stock only</span>
              </label>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-winnys-muted" />
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-xl border border-winnys-border bg-white px-3.5 py-2.5 text-xs font-medium text-winnys-charcoal focus:border-winnys-red focus:outline-none sm:text-sm"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {MART_CATEGORIES.map((cat) => (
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

          {/* Result Count */}
          <p className="mt-6 text-xs font-medium text-winnys-muted">
            Showing <span className="font-semibold text-winnys-charcoal">{products.length}</span> of{' '}
            {total} items
            {category !== 'All' ? ` in ${category}` : ''}
          </p>

          {/* Products Grid */}
          {loading ? (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-winnys-ivory" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-winnys-border bg-winnys-ivory/40 p-12 text-center">
              <p className="font-display text-lg font-bold text-winnys-charcoal">
                No products matched your filter.
              </p>
              <p className="mt-1 text-sm text-winnys-muted">
                Try clearing your search or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  handleCategoryChange('All');
                  setInStockOnly(false);
                }}
                className="mt-5 rounded-full bg-winnys-red px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

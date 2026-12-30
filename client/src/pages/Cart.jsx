import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Store, UtensilsCrossed } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../utils/formatCurrency';
import { PageTransition } from '../components/common/MotionPrimitives';
import { Button } from '../components/buttons/Button';

export function Cart() {
  useDocumentTitle({
    title: 'Shopping Cart',
    description: 'Review your Winnys Mart groceries and Winny\'s Meals items before checkout.',
  });

  const { items, martItems, mealItems, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const renderGroup = (title, Icon, groupItems) => {
    if (groupItems.length === 0) return null;
    return (
      <div className="rounded-2xl border border-winnys-border bg-white overflow-hidden">
        <div className="flex items-center gap-2 border-b border-winnys-border bg-winnys-ivory/60 px-5 py-3.5">
          <Icon className="h-4 w-4 text-winnys-red" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-winnys-charcoal">
            {title} ({groupItems.reduce((s, i) => s + i.quantity, 0)})
          </h2>
        </div>

        <ul className="divide-y divide-winnys-border">
          {groupItems.map((item) => (
            <li
              key={`${item.itemType}:${item.itemId}`}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-xl bg-winnys-ivory object-cover"
                />
                <div>
                  <p className="text-xs font-medium text-winnys-muted">{item.categoryName}</p>
                  <h3 className="font-display text-base font-bold text-winnys-charcoal">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-winnys-charcoal">
                    {formatNaira(item.price)}
                    {item.unit ? <span className="font-normal text-winnys-muted"> · {item.unit}</span> : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-full border border-winnys-border bg-white p-0.5">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => updateQuantity(item.itemType, item.itemId, item.quantity - 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-winnys-charcoal hover:bg-winnys-ivory"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-bold text-winnys-charcoal">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => updateQuantity(item.itemType, item.itemId, item.quantity + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-winnys-charcoal hover:bg-winnys-ivory"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="min-w-[5.5rem] text-right font-display text-base font-bold text-winnys-charcoal">
                  {formatNaira(item.price * item.quantity)}
                </p>

                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.itemType, item.itemId)}
                  className="rounded-lg p-2 text-winnys-muted hover:bg-winnys-red-soft hover:text-winnys-red transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <PageTransition>
      <section className="section-padding bg-winnys-ivory/40 min-h-[70vh]">
        <div className="container-winnys">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-winnys-charcoal sm:text-4xl">
                Your Cart
              </h1>
              <p className="mt-1 text-sm text-winnys-muted">
                Review your Winnys Mart products and Winny&apos;s Meals selections.
              </p>
            </div>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-winnys-muted hover:text-winnys-red transition-colors"
              >
                Clear Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-winnys-border bg-white p-12 text-center shadow-subtle">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-winnys-ivory text-winnys-red">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-winnys-charcoal">
                Your cart is currently empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-winnys-muted">
                Explore everyday groceries at Winnys Mart or freshly prepared African &amp; Chinese
                dishes at Winny&apos;s Meals.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button to="/mart/products" variant="primary" size="lg">
                  <span>Shop Winnys Mart</span>
                </Button>
                <Button to="/meals" variant="secondary" size="lg">
                  <span>Order Winny&apos;s Meals</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-6">
                {renderGroup('Winnys Mart Products', Store, martItems)}
                {renderGroup("Winny's Meals Order", UtensilsCrossed, mealItems)}
              </div>

              <aside className="lg:col-span-4">
                <div className="sticky top-28 rounded-2xl border border-winnys-border bg-white p-6 shadow-subtle">
                  <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                    Order Summary
                  </h2>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-winnys-muted">Subtotal</dt>
                      <dd className="font-semibold text-winnys-charcoal">
                        {formatNaira(subtotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-winnys-muted">Delivery / Pickup</dt>
                      <dd className="text-xs font-medium text-winnys-muted">Calculated at checkout</dd>
                    </div>
                    <div className="flex justify-between border-t border-winnys-border pt-3 text-base">
                      <dt className="font-display font-bold text-winnys-charcoal">Estimated Total</dt>
                      <dd className="font-display font-extrabold text-winnys-charcoal">
                        {formatNaira(subtotal)}
                      </dd>
                    </div>
                  </dl>

                  <Button to="/checkout" variant="primary" size="lg" className="mt-6 w-full">
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <div className="mt-4 flex justify-center gap-4 text-xs text-winnys-muted">
                    <Link to="/mart/products" className="hover:text-winnys-red">
                      + Add Groceries
                    </Link>
                    <span>·</span>
                    <Link to="/meals" className="hover:text-winnys-red">
                      + Add Meals
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

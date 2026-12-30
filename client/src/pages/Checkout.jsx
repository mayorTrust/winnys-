import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Truck,
  Store,
  UtensilsCrossed,
  CreditCard,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { BUSINESS_INFO } from '../config/businessConfig';
import { formatNaira } from '../utils/formatCurrency';
import { PageTransition } from '../components/common/MotionPrimitives';
import { Button } from '../components/buttons/Button';

export function Checkout() {
  useDocumentTitle({
    title: 'Checkout — WINNYS',
    description: 'Complete your Winnys Mart or Winny\'s Meals order with secure Paystack checkout.',
  });

  const navigate = useNavigate();
  const { items, subtotal, hasMeals, clearCart } = useCart();

  const [fulfillmentType, setFulfillmentType] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('paystack');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    deliveryAddress: '',
    deliveryNotes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedPickupOrder, setConfirmedPickupOrder] = useState(null);

  const deliveryFee = fulfillmentType === 'delivery' ? BUSINESS_INFO.deliveryFeeMagbon : 0;
  const totalAmount = subtotal + deliveryFee;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address for your receipt.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setError('Please enter a valid telephone number.');
      return;
    }
    if (fulfillmentType === 'delivery' && form.deliveryAddress.trim().length < 5) {
      setError('Please provide your delivery address.');
      return;
    }

    setSubmitting(true);
    try {
      const orderRes = await api.createOrder({
        customer: {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        fulfillmentType,
        deliveryAddress: fulfillmentType === 'delivery' ? form.deliveryAddress.trim() : '',
        deliveryNotes: form.deliveryNotes.trim(),
        paymentMethod,
        items: items.map((i) => ({
          itemType: i.itemType,
          itemId: i.itemId,
          quantity: i.quantity,
        })),
      });

      const createdOrder = orderRes.data;

      if (paymentMethod === 'pay_on_pickup') {
        clearCart();
        setConfirmedPickupOrder(createdOrder);
        return;
      }

      // Secure server-side Paystack initialization
      const callbackUrl = `${window.location.origin}/payment/callback`;
      const payRes = await api.initializePayment({
        orderId: createdOrder._id,
        callbackUrl,
      });

      const { authorizationUrl, isTestSimulation, reference } = payRes.data;

      if (isTestSimulation) {
        navigate(`/payment/callback?reference=${encodeURIComponent(reference)}&mode=test_simulation`);
      } else {
        window.location.href = authorizationUrl;
      }
    } catch (err) {
      setError(err.message || 'Unable to process checkout. Please review your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedPickupOrder) {
    return (
      <PageTransition>
        <section className="section-padding bg-winnys-ivory/40">
          <div className="container-winnys max-w-2xl">
            <div className="rounded-3xl border border-winnys-border bg-white p-8 sm:p-12 text-center shadow-card">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
              <h1 className="mt-5 font-display text-3xl font-bold text-winnys-charcoal">
                Order Confirmed
              </h1>
              <p className="mt-2 text-sm text-winnys-muted">
                Order Reference:{' '}
                <strong className="text-winnys-charcoal">{confirmedPickupOrder.orderNumber}</strong>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-winnys-muted">
                Your order for <strong>{formatNaira(confirmedPickupOrder.totalAmount)}</strong> has
                been logged with WINNYS ({confirmedPickupOrder.fulfillmentType}). Payment is due
                upon {confirmedPickupOrder.fulfillmentType === 'delivery' ? 'delivery' : 'pickup'}{' '}
                at {BUSINESS_INFO.location.plaza}.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/" variant="primary">Return Home</Button>
                <Button to="/meals" variant="outline">Browse Winny&apos;s Meals</Button>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-winnys py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-winnys-charcoal">Your cart is empty</h1>
        <p className="mt-2 text-sm text-winnys-muted">Add groceries or meals before checking out.</p>
        <Button to="/mart/products" variant="primary" className="mt-6">
          Shop Winnys Mart
        </Button>
      </div>
    );
  }

  return (
    <PageTransition>
      <section className="section-padding bg-winnys-ivory/40">
        <div className="container-winnys">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-sm font-medium text-winnys-muted hover:text-winnys-red"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Cart</span>
          </Link>

          <h1 className="mt-4 font-display text-3xl font-bold text-winnys-charcoal sm:text-4xl">
            Checkout
          </h1>

          <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12" noValidate>
            {/* Left Column: Fulfillment, Customer & Payment */}
            <div className="lg:col-span-7 space-y-6">
              {error && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-winnys-red/30 bg-winnys-red-soft p-4 text-sm text-winnys-red">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Fulfillment Selector */}
              <div className="rounded-2xl border border-winnys-border bg-white p-6">
                <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                  1. Fulfillment Option
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                      fulfillmentType === 'delivery'
                        ? 'border-winnys-red bg-winnys-red-soft/60'
                        : 'border-winnys-border hover:border-winnys-charcoal/30'
                    }`}
                  >
                    <Truck className="h-5 w-5 text-winnys-red" />
                    <span className="mt-2 text-sm font-bold text-winnys-charcoal">Delivery</span>
                    <span className="text-xs text-winnys-muted">
                      {formatNaira(BUSINESS_INFO.deliveryFeeMagbon)} Magbon axis
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                      fulfillmentType === 'pickup'
                        ? 'border-winnys-red bg-winnys-red-soft/60'
                        : 'border-winnys-border hover:border-winnys-charcoal/30'
                    }`}
                  >
                    <Store className="h-5 w-5 text-winnys-red" />
                    <span className="mt-2 text-sm font-bold text-winnys-charcoal">Takeaway / Pickup</span>
                    <span className="text-xs text-winnys-muted">Free at Winnys Plaza</span>
                  </button>

                  {hasMeals && (
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('dine-in')}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                        fulfillmentType === 'dine-in'
                          ? 'border-winnys-red bg-winnys-red-soft/60'
                          : 'border-winnys-border hover:border-winnys-charcoal/30'
                      }`}
                    >
                      <UtensilsCrossed className="h-5 w-5 text-winnys-red" />
                      <span className="mt-2 text-sm font-bold text-winnys-charcoal">Dine-In</span>
                      <span className="text-xs text-winnys-muted">Winny&apos;s Meals Lounge</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Customer Details */}
              <div className="rounded-2xl border border-winnys-border bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                  2. Customer Details
                </h2>

                <div>
                  <label htmlFor="checkout-name" className="label-winnys">Full Name *</label>
                  <input
                    id="checkout-name"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="input-winnys"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="checkout-email" className="label-winnys">Email Address *</label>
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="input-winnys"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="label-winnys">Telephone Number *</label>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 080..."
                      className="input-winnys"
                    />
                  </div>
                </div>

                {fulfillmentType === 'delivery' && (
                  <div>
                    <label htmlFor="checkout-address" className="label-winnys">Delivery Address *</label>
                    <textarea
                      id="checkout-address"
                      name="deliveryAddress"
                      rows={2}
                      required
                      value={form.deliveryAddress}
                      onChange={handleChange}
                      placeholder="Street address, landmark, Magbon / Oko-Afo / Agunmo area, Lagos"
                      className="input-winnys"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="checkout-notes" className="label-winnys">
                    Order or Delivery Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    name="deliveryNotes"
                    type="text"
                    value={form.deliveryNotes}
                    onChange={handleChange}
                    placeholder="Spice preference, gate instructions, or pickup time..."
                    className="input-winnys"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="rounded-2xl border border-winnys-border bg-white p-6">
                <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                  3. Payment Method
                </h2>

                <div className="mt-4 space-y-3">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                      paymentMethod === 'paystack'
                        ? 'border-winnys-red bg-winnys-red-soft/50'
                        : 'border-winnys-border'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paystack"
                      checked={paymentMethod === 'paystack'}
                      onChange={() => setPaymentMethod('paystack')}
                      className="mt-1 accent-winnys-red"
                    />
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-sm text-winnys-charcoal">
                        <CreditCard className="h-4 w-4 text-winnys-red" />
                        <span>Pay Online with Paystack</span>
                      </div>
                      <p className="mt-1 text-xs text-winnys-muted">
                        Cards, bank transfer, or USSD — verified securely server-side by Paystack.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                      paymentMethod === 'pay_on_pickup'
                        ? 'border-winnys-red bg-winnys-red-soft/50'
                        : 'border-winnys-border'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="pay_on_pickup"
                      checked={paymentMethod === 'pay_on_pickup'}
                      onChange={() => setPaymentMethod('pay_on_pickup')}
                      className="mt-1 accent-winnys-red"
                    />
                    <div>
                      <p className="font-semibold text-sm text-winnys-charcoal">
                        Pay on Pickup / Delivery
                      </p>
                      <p className="mt-1 text-xs text-winnys-muted">
                        Settle via POS or cash at Winnys Plaza or upon doorstep handover.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 rounded-2xl border border-winnys-border bg-white p-6 shadow-subtle">
                <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                  Order Review
                </h2>

                <ul className="mt-4 max-h-72 divide-y divide-winnys-border overflow-y-auto">
                  {items.map((item) => (
                    <li
                      key={`${item.itemType}:${item.itemId}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-11 w-11 shrink-0 rounded-lg bg-winnys-ivory object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-winnys-charcoal">{item.name}</p>
                          <p className="text-xs text-winnys-muted">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-semibold text-winnys-charcoal">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-winnys-border pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-winnys-muted">Subtotal</dt>
                    <dd className="font-semibold text-winnys-charcoal">{formatNaira(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-winnys-muted">Delivery Fee</dt>
                    <dd className="font-semibold text-winnys-charcoal">
                      {deliveryFee === 0 ? 'Free' : formatNaira(deliveryFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-winnys-border pt-3 text-lg">
                    <dt className="font-display font-bold text-winnys-charcoal">Total</dt>
                    <dd className="font-display font-extrabold text-winnys-red">
                      {formatNaira(totalAmount)}
                    </dd>
                  </div>
                </dl>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="mt-6 w-full"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {submitting
                      ? 'Preparing Order...'
                      : paymentMethod === 'paystack'
                      ? `Pay ${formatNaira(totalAmount)} with Paystack`
                      : `Confirm Order (${formatNaira(totalAmount)})`}
                  </span>
                </Button>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </PageTransition>
  );
}

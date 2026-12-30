import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, Loader2, ShieldAlert } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../utils/formatCurrency';
import { PageTransition } from '../components/common/MotionPrimitives';
import { Button } from '../components/buttons/Button';

export function PaymentCallback() {
  useDocumentTitle({
    title: 'Payment Verification — WINNYS',
    description: 'Verifying your Paystack transaction securely on the WINNYS server.',
  });

  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const reference = searchParams.get('reference') || searchParams.get('trxref') || '';
  const isTestMode = searchParams.get('mode') === 'test_simulation';

  const [status, setStatus] = useState(isTestMode ? 'awaiting_sim' : 'verifying');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const runVerification = useCallback(
    async (simulateOutcome) => {
      if (!reference) {
        setStatus('failed');
        setError('No payment reference was provided.');
        return;
      }
      setStatus('verifying');
      setError('');
      try {
        const res = await api.verifyPayment(reference, simulateOutcome);
        setResult(res.data);
        if (res.verified) {
          clearCart();
          setStatus('success');
        } else {
          setStatus('failed');
          setError(res.data?.payment?.gatewayResponse || 'Payment was not approved.');
        }
      } catch (err) {
        setStatus('failed');
        setError(err.message || 'Unable to verify payment right now.');
      }
    },
    [reference, clearCart]
  );

  useEffect(() => {
    if (!isTestMode) {
      runVerification();
    }
  }, [isTestMode, runVerification]);

  return (
    <PageTransition>
      <section className="section-padding bg-winnys-ivory/40 min-h-[70vh]">
        <div className="container-winnys max-w-xl">
          <div className="rounded-3xl border border-winnys-border bg-white p-8 sm:p-12 text-center shadow-card">
            {status === 'awaiting_sim' && (
              <>
                <ShieldAlert className="mx-auto h-12 w-12 text-winnys-yellow-dark" />
                <h1 className="mt-4 font-display text-2xl font-bold text-winnys-charcoal">
                  Paystack Local Test Simulation
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-winnys-muted">
                  Reference <strong className="text-winnys-charcoal">{reference}</strong> was
                  initialized without a live <code className="font-mono">PAYSTACK_SECRET_KEY</code>.
                  Choose an outcome below to test server-side payment verification and order status
                  updates.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button variant="primary" onClick={() => runVerification('success')}>
                    Simulate Approved Payment
                  </Button>
                  <Button variant="outline" onClick={() => runVerification('failed')}>
                    Simulate Declined Payment
                  </Button>
                </div>
              </>
            )}

            {status === 'verifying' && (
              <>
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-winnys-red" />
                <h1 className="mt-4 font-display text-2xl font-bold text-winnys-charcoal">
                  Verifying Payment...
                </h1>
                <p className="mt-2 text-sm text-winnys-muted">
                  Confirming reference <span className="font-mono">{reference}</span> directly with
                  our payment server.
                </p>
              </>
            )}

            {status === 'success' && result && (
              <>
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                <h1 className="mt-4 font-display text-3xl font-bold text-winnys-charcoal">
                  Payment Verified!
                </h1>
                <p className="mt-2 text-sm text-winnys-muted">
                  Thank you, <strong className="text-winnys-charcoal">{result.order?.customerSnapshot?.fullName}</strong>.
                  Your order has been confirmed.
                </p>

                <div className="mt-6 rounded-2xl bg-winnys-ivory/70 p-5 text-left text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-winnys-muted">Order Number</span>
                    <span className="font-bold text-winnys-charcoal">{result.order?.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-winnys-muted">Payment Reference</span>
                    <span className="font-mono text-xs font-semibold text-winnys-charcoal">
                      {result.payment?.reference}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-winnys-muted">Amount Paid</span>
                    <span className="font-bold text-winnys-red">
                      {formatNaira(result.payment?.amount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-winnys-muted">Fulfillment</span>
                    <span className="capitalize font-medium text-winnys-charcoal">
                      {result.order?.fulfillmentType}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button to="/" variant="primary">Return to Homepage</Button>
                  <Button to="/mart/products" variant="outline">Continue Shopping</Button>
                </div>
              </>
            )}

            {status === 'failed' && (
              <>
                <XCircle className="mx-auto h-14 w-14 text-winnys-red" />
                <h1 className="mt-4 font-display text-2xl font-bold text-winnys-charcoal">
                  Payment Not Completed
                </h1>
                <p className="mt-2 text-sm text-winnys-muted">{error}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button to="/checkout" variant="primary">Try Checkout Again</Button>
                  <Button to="/contact" variant="outline">Contact Support</Button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

const crypto = require('crypto');

const PAYSTACK_BASE_URL = 'https://api.paystack.co';

function getPaystackSecretKey() {
  const key = (process.env.PAYSTACK_SECRET_KEY || '').trim();
  if (!key || key === 'sk_test_your_paystack_secret_key_here') {
    return null;
  }
  return key;
}

function isPaystackConfigured() {
  return Boolean(getPaystackSecretKey());
}

/**
 * Initialize a Paystack transaction on the server side.
 * Never exposes secret keys to the frontend.
 * When PAYSTACK_SECRET_KEY is not configured (local dev/staging before credentials),
 * returns a clearly flagged test-simulation URL so the checkout & verification flow
 * can be demonstrated end-to-end safely.
 */
async function initializeTransaction({ email, amountNgn, reference, callbackUrl, metadata = {} }) {
  const amountKobo = Math.round(Number(amountNgn) * 100);
  const secretKey = getPaystackSecretKey();

  if (!secretKey) {
    const clientUrl = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');
    const simCallback = callbackUrl || `${clientUrl}/payment/callback`;
    const separator = simCallback.includes('?') ? '&' : '?';
    return {
      isTestSimulation: true,
      reference,
      amountKobo,
      authorizationUrl: `${simCallback}${separator}reference=${encodeURIComponent(reference)}&mode=test_simulation`,
      accessCode: `SIM_${reference}`,
      gatewayResponse: 'Paystack test simulation initialized (configure PAYSTACK_SECRET_KEY for live/test API)',
    };
  }

  const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      amount: amountKobo,
      reference,
      currency: 'NGN',
      callback_url: callbackUrl,
      metadata,
    }),
  });

  const payload = await response.json();
  if (!response.ok || !payload.status) {
    const err = new Error(payload.message || 'Unable to initialize Paystack transaction');
    err.statusCode = 502;
    throw err;
  }

  return {
    isTestSimulation: false,
    reference: payload.data.reference,
    amountKobo,
    authorizationUrl: payload.data.authorization_url,
    accessCode: payload.data.access_code,
    gatewayResponse: payload.message || 'Authorization URL created',
  };
}

/**
 * Verify a Paystack transaction strictly on the server side.
 * Never trusts client-side payment status claims.
 */
async function verifyTransaction(reference, { simulateOutcome } = {}) {
  const secretKey = getPaystackSecretKey();

  if (!secretKey) {
    // Only allowed when server has no Paystack key configured (dev/demo mode)
    const outcome = simulateOutcome === 'failed' ? 'failed' : 'success';
    return {
      isTestSimulation: true,
      verified: outcome === 'success',
      status: outcome,
      reference,
      channel: 'card_test_simulation',
      paidAt: outcome === 'success' ? new Date() : null,
      gatewayResponse:
        outcome === 'success'
          ? 'Approved (Local Test Simulation — configure PAYSTACK_SECRET_KEY for live Paystack verification)'
          : 'Declined (Local Test Simulation)',
      amountKobo: null, // Caller validates against stored Payment record
    };
  }

  const response = await fetch(
    `${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
    }
  );

  const payload = await response.json();
  if (!response.ok || !payload.status) {
    const err = new Error(payload.message || 'Paystack verification request failed');
    err.statusCode = 502;
    throw err;
  }

  const data = payload.data || {};
  const status = data.status === 'success' ? 'success' : data.status === 'abandoned' ? 'abandoned' : 'failed';

  return {
    isTestSimulation: false,
    verified: status === 'success',
    status,
    reference: data.reference,
    amountKobo: Number(data.amount),
    channel: data.channel || '',
    paidAt: data.paid_at ? new Date(data.paid_at) : null,
    gatewayResponse: data.gateway_response || payload.message || '',
  };
}

/**
 * Verify Paystack Webhook signature (x-paystack-signature) using HMAC SHA-512.
 */
function verifyWebhookSignature(rawBody, signature) {
  const secretKey = getPaystackSecretKey();
  if (!secretKey || !signature) return false;
  const hash = crypto.createHmac('sha512', secretKey).update(rawBody).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(signature));
}

module.exports = {
  isPaystackConfigured,
  initializeTransaction,
  verifyTransaction,
  verifyWebhookSignature,
};

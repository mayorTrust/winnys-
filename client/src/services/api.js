const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'winnys_admin_token';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

async function request(path, { method = 'GET', body, auth = false, isFormData = false } = {}) {
  const headers = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth) {
    const token = getStoredToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  // Public
  health: () => request('/health'),
  getCategories: (division) =>
    request(`/categories${division ? `?division=${encodeURIComponent(division)}` : ''}`),
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    ).toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (idOrSlug) => request(`/products/${encodeURIComponent(idOrSlug)}`),
  getMenuItems: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    ).toString();
    return request(`/menu${qs ? `?${qs}` : ''}`);
  },
  createOrder: (payload) => request('/orders', { method: 'POST', body: payload }),
  trackOrder: (orderNumber) => request(`/orders/track/${encodeURIComponent(orderNumber)}`),
  initializePayment: (payload) => request('/payments/initialize', { method: 'POST', body: payload }),
  verifyPayment: (reference, simulateOutcome) =>
    request(
      `/payments/verify/${encodeURIComponent(reference)}${
        simulateOutcome ? `?simulateOutcome=${encodeURIComponent(simulateOutcome)}` : ''
      }`
    ),
  submitContactEnquiry: (payload) => request('/enquiries/contact', { method: 'POST', body: payload }),
  submitCateringEnquiry: (payload) => request('/enquiries/catering', { method: 'POST', body: payload }),

  // Admin Auth
  adminLogin: (credentials) => request('/auth/admin/login', { method: 'POST', body: credentials }),
  getAdminMe: () => request('/auth/admin/me', { auth: true }),

  // Admin Dashboard & CRUD
  getDashboardSummary: () => request('/dashboard/summary', { auth: true }),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return request('/products/upload', { method: 'POST', body: formData, auth: true, isFormData: true });
  },
  createProduct: (payload) => request('/products', { method: 'POST', body: payload, auth: true }),
  updateProduct: (id, payload) => request(`/products/${id}`, { method: 'PUT', body: payload, auth: true }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE', auth: true }),

  createMenuItem: (payload) => request('/menu', { method: 'POST', body: payload, auth: true }),
  updateMenuItem: (id, payload) => request(`/menu/${id}`, { method: 'PUT', body: payload, auth: true }),
  deleteMenuItem: (id) => request(`/menu/${id}`, { method: 'DELETE', auth: true }),

  getAdminOrders: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    ).toString();
    return request(`/orders${qs ? `?${qs}` : ''}`, { auth: true });
  },
  updateOrderStatus: (id, payload) =>
    request(`/orders/${id}/status`, { method: 'PATCH', body: payload, auth: true }),

  getAdminEnquiries: () => request('/enquiries/admin', { auth: true }),
  updateContactEnquiry: (id, payload) =>
    request(`/enquiries/admin/contact/${id}`, { method: 'PATCH', body: payload, auth: true }),
  updateCateringEnquiry: (id, payload) =>
    request(`/enquiries/admin/catering/${id}`, { method: 'PATCH', body: payload, auth: true }),
};

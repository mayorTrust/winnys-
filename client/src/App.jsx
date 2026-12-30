import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { MainLayout } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ProtectedAdminRoute } from './pages/admin/ProtectedAdminRoute';

// Primary landing page loaded eagerly for instant LCP
import { Home } from './pages/Home';

// Route-level code splitting for optimal bundle performance
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Mart = lazy(() => import('./pages/Mart').then((m) => ({ default: m.Mart })));
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetails = lazy(() =>
  import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetails }))
);
const Meals = lazy(() => import('./pages/Meals').then((m) => ({ default: m.Meals })));
const Catering = lazy(() => import('./pages/Catering').then((m) => ({ default: m.Catering })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Cart = lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })));
const PaymentCallback = lazy(() =>
  import('./pages/PaymentCallback').then((m) => ({ default: m.PaymentCallback }))
);
const PrivacyPolicy = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy }))
);
const TermsOfService = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.TermsOfService }))
);

const AdminLogin = lazy(() =>
  import('./pages/admin/AdminLogin').then((m) => ({ default: m.AdminLogin }))
);
const AdminDashboard = lazy(() =>
  import('./pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const AdminProducts = lazy(() =>
  import('./pages/admin/AdminProducts').then((m) => ({ default: m.AdminProducts }))
);
const AdminMeals = lazy(() =>
  import('./pages/admin/AdminMeals').then((m) => ({ default: m.AdminMeals }))
);
const AdminOrders = lazy(() =>
  import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrders }))
);
const AdminEnquiries = lazy(() =>
  import('./pages/admin/AdminEnquiries').then((m) => ({ default: m.AdminEnquiries }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-winnys-border border-t-winnys-red" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                {/* Public Customer Website */}
                <Route element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="mart" element={<Mart />} />
                  <Route path="mart/products" element={<Products />} />
                  <Route path="mart/products/:idOrSlug" element={<ProductDetails />} />
                  <Route path="meals" element={<Meals />} />
                  <Route path="catering" element={<Catering />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="cart" element={<Cart />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="payment/callback" element={<PaymentCallback />} />
                  <Route path="privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="terms" element={<TermsOfService />} />
                </Route>

                {/* Separate Protected Administrator Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route element={<ProtectedAdminRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="products" element={<AdminProducts />} />
                    <Route path="meals" element={<AdminMeals />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="enquiries" element={<AdminEnquiries />} />
                  </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </MotionConfig>
  );
}

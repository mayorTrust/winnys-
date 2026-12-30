import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';
import { WhatsAppFloatingButton } from '../common/WhatsAppButton';
import { useCart } from '../../context/CartContext';

export function MainLayout() {
  const { pathname } = useLocation();
  const { toastMessage } = useCart();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-winnys-white text-winnys-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloatingButton />

      {/* Global Subtle Cart Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-winnys-charcoal px-5 py-3 text-sm font-medium text-white shadow-elevated sm:bottom-6"
          >
            <CheckCircle2 className="h-4 w-4 text-winnys-yellow shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

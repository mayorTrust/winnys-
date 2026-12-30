import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const CART_STORAGE_KEY = 'winnys_cart_v1';
const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 2800);
  }, []);

  const addItem = useCallback(
    (entry, qty = 1) => {
      const safeQty = Math.max(Math.floor(Number(qty) || 1), 1);
      setItems((prev) => {
        const key = `${entry.itemType}:${entry.itemId}`;
        const existingIndex = prev.findIndex((i) => `${i.itemType}:${i.itemId}` === key);
        if (existingIndex >= 0) {
          const updated = [...prev];
          const maxStock = entry.maxStock || 200;
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(updated[existingIndex].quantity + safeQty, maxStock),
          };
          return updated;
        }
        return [
          ...prev,
          {
            itemType: entry.itemType, // 'product' | 'meal'
            itemId: entry.itemId,
            slug: entry.slug || '',
            name: entry.name,
            categoryName: entry.categoryName || '',
            price: Number(entry.price) || 0,
            image: entry.image || '',
            unit: entry.unit || '',
            maxStock: entry.maxStock || 200,
            quantity: safeQty,
          },
        ];
      });
      showToast(`Added "${entry.name}" to cart`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((itemType, itemId, nextQty) => {
    const qty = Math.floor(Number(nextQty));
    setItems((prev) => {
      if (qty <= 0) {
        return prev.filter((i) => !(i.itemType === itemType && i.itemId === itemId));
      }
      return prev.map((i) =>
        i.itemType === itemType && i.itemId === itemId
          ? { ...i, quantity: Math.min(qty, i.maxStock || 200) }
          : i
      );
    });
  }, []);

  const removeItem = useCallback((itemType, itemId) => {
    setItems((prev) => prev.filter((i) => !(i.itemType === itemType && i.itemId === itemId)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const summary = useMemo(() => {
    const martItems = items.filter((i) => i.itemType === 'product');
    const mealItems = items.filter((i) => i.itemType === 'meal');
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
    return {
      martItems,
      mealItems,
      itemCount,
      subtotal,
      hasMart: martItems.length > 0,
      hasMeals: mealItems.length > 0,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      ...summary,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      toastMessage,
    }),
    [items, summary, addItem, updateQuantity, removeItem, clearCart, toastMessage]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

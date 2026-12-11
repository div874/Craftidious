'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '@/lib/products';

type Line = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: Line[];
  count: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, n: number) => void;
};

const STORAGE_KEY = 'craftidious-cart-v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Line[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Line[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((n, x) => n + x.quantity, 0),
      subtotal: items.reduce((n, x) => n + x.product.price * x.quantity, 0),
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      add: (p) => {
        setItems((old) => {
          const found = old.find((x) => x.product.id === p.id);
          return found
            ? old.map((x) =>
                x.product.id === p.id ? { ...x, quantity: x.quantity + 1 } : x
              )
            : [...old, { product: p, quantity: 1 }];
        });
        setIsDrawerOpen(true);
      },
      remove: (id) => setItems((old) => old.filter((x) => x.product.id !== id)),
      setQty: (id, n) =>
        setItems((old) =>
          old.map((x) =>
            x.product.id === id ? { ...x, quantity: Math.max(1, n) } : x
          )
        ),
    }),
    [items, isDrawerOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return c;
}

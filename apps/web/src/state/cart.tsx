import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '@first-law/types';

type CartLine = { product: Product; quantity: number };

type CartContextValue = {
  items: CartLine[];
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  totalCents: number;
  checkout: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [cart, setCart] = useState<Record<string, number>>(() => {
    const raw = localStorage.getItem('cart');
    return raw ? JSON.parse(raw) : {};
  });

  useEffect(() => { fetch('/api/products').then(r => r.json()).then(setCatalog); }, []);
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);

  const items: CartLine[] = useMemo(() => {
    return Object.entries(cart).map(([productId, quantity]) => ({
      product: catalog.find(p => p.id === productId)!,
      quantity: quantity as number,
    })).filter(i => !!i.product);
  }, [cart, catalog]);

  const totalCents = useMemo(() => items.reduce((s, i) => s + i.product.priceCents * i.quantity, 0), [items]);

  const addToCart = (productId: string, quantity: number) => {
    setCart(prev => ({ ...prev, [productId]: (prev[productId] || 0) + quantity }));
  };
  const removeFromCart = (productId: string) => {
    setCart(({ [productId]: _omit, ...rest }) => rest);
  };

  const checkout = async () => {
    const itemsPayload = items.map(i => ({ productId: i.product.id, quantity: i.quantity }));
    const res = await fetch('/api/checkout/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: itemsPayload,
        successUrl: window.location.origin + '/checkout/success',
        cancelUrl: window.location.origin + '/cart',
      })
    });
    const data = await res.json();
    if (data.checkoutUrl) window.location.href = data.checkoutUrl;
  };

  const value: CartContextValue = { items, addToCart, removeFromCart, totalCents, checkout };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}


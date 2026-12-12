"use client";

import * as React from "react";

export type CartLine = {
  slug: string;
  name: string;
  brand: string;
  price: number;
  accent: string;
  icon: string;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  ready: boolean;
  count: number;
  subtotal: number;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "cashstore.cart.v1";
const CartContext = React.createContext<CartContextValue | null>(null);

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((line): line is CartLine => {
        if (!line || typeof line !== "object") return false;
        const candidate = line as Partial<CartLine>;
        return (
          typeof candidate.slug === "string" &&
          typeof candidate.name === "string" &&
          typeof candidate.price === "number" &&
          typeof candidate.quantity === "number" &&
          candidate.quantity > 0
        );
      })
      .map((line) => ({
        slug: line.slug,
        name: line.name,
        brand: typeof line.brand === "string" ? line.brand : "",
        price: line.price,
        accent: typeof line.accent === "string" ? line.accent : "from-violet-500 to-indigo-600",
        icon: typeof line.icon === "string" ? line.icon : "gift",
        quantity: Math.min(99, Math.max(1, Math.floor(line.quantity))),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartLine[]>([]);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setItems(readStorage());
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable (private mode); the cart still works in memory.
    }
  }, [items, ready]);

  const add = React.useCallback((line: Omit<CartLine, "quantity">, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.slug === line.slug);
      if (existing) {
        return current.map((item) =>
          item.slug === line.slug
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        );
      }
      return [...current, { ...line, quantity: Math.min(99, Math.max(1, quantity)) }];
    });
  }, []);

  const setQuantity = React.useCallback((slug: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.slug !== slug)
        : current.map((item) =>
            item.slug === slug ? { ...item, quantity: Math.min(99, quantity) } : item,
          ),
    );
  }, []);

  const remove = React.useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clear = React.useCallback(() => setItems([]), []);

  const value: CartContextValue = React.useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { items, ready, count, subtotal, add, setQuantity, remove, clear };
  }, [items, ready, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

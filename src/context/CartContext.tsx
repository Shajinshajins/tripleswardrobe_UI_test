import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product } from '@/lib/products';

interface CartContextValue {
  items: CartItem[];
  counts: Record<string, number>;
  totalQty: number;
  add: (product: Product, size?: string) => void;
  increment: (productId: string, size?: string) => void;
  decrement: (productId: string, size?: string) => void;
  remove: (productId: string, size?: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'tswb_cart_v1';

const lineKey = (productId: string, size?: string) => `${productId}__${size ?? ''}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = useCallback((product: Product, size?: string) => {
    setItems((prev) => {
      const key = lineKey(product.id, size);
      const existing = prev.find(
        (it) => lineKey(it.product.id, it.size) === key
      );
      if (existing) {
        return prev.map((it) =>
          lineKey(it.product.id, it.size) === key
            ? { ...it, qty: it.qty + 1 }
            : it
        );
      }
      return [...prev, { product, size, qty: 1 }];
    });
  }, []);

  const increment = useCallback((productId: string, size?: string) => {
    setItems((prev) =>
      prev.map((it) =>
        lineKey(it.product.id, it.size) === lineKey(productId, size)
          ? { ...it, qty: it.qty + 1 }
          : it
      )
    );
  }, []);

  const decrement = useCallback((productId: string, size?: string) => {
    setItems((prev) =>
      prev
        .map((it) =>
          lineKey(it.product.id, it.size) === lineKey(productId, size)
            ? { ...it, qty: it.qty - 1 }
            : it
        )
        .filter((it) => it.qty > 0)
    );
  }, []);

  const remove = useCallback((productId: string, size?: string) => {
    setItems((prev) =>
      prev.filter(
        (it) => lineKey(it.product.id, it.size) !== lineKey(productId, size)
      )
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const it of items) {
      map[it.product.id] = (map[it.product.id] ?? 0) + it.qty;
    }
    return map;
  }, [items]);

  const totalQty = useMemo(
    () => items.reduce((sum, it) => sum + it.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, counts, totalQty, add, increment, decrement, remove, clear }),
    [items, counts, totalQty, add, increment, decrement, remove, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}

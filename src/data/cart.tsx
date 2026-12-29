import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { gs, waLink, type Product } from './catalogo';

export interface CartItem {
  id: string;
  size: string;
  qty: number;
}

interface CartCtx {
  items: CartItem[];
  count: number;
  total: number;
  add: (id: string, size: string) => void;
  setQty: (index: number, delta: number) => void;
  remove: (index: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  entrega: 'retiro' | 'delivery';
  setEntrega: (v: 'retiro' | 'delivery') => void;
  checkoutUrl: (cliente: { nombre: string; tel: string; direccion?: string }) => string;
}

const CartContext = createContext<CartCtx | null>(null);
const KEY = 'lubrimax_cart_v1';

export function CartProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') || []; } catch { return []; }
  });
  const [open, setOpen] = useState(false);
  const [entrega, setEntrega] = useState<'retiro' | 'delivery'>('retiro');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* noop */ }
  }, [items]);

  const valid = useMemo(
    () => items.filter((i) => products.some((p) => p.id === i.id && p.precios[i.size] != null)),
    [items, products]
  );

  const priceOf = (id: string, size: string) =>
    products.find((p) => p.id === id)?.precios[size] ?? 0;

  const total = valid.reduce((a, i) => a + priceOf(i.id, i.size) * i.qty, 0);
  const count = valid.reduce((a, i) => a + i.qty, 0);

  const add = (id: string, size: string) =>
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { id, size, qty: 1 }];
    });

  const setQty = (index: number, delta: number) =>
    setItems((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      item.qty += delta;
      if (item.qty < 1) next.splice(index, 1);
      return next;
    });

  const remove = (index: number) =>
    setItems((prev) => prev.filter((_, i) => i !== index));

  const clear = () => setItems([]);

  const checkoutUrl = (cliente: { nombre: string; tel: string; direccion?: string }) => {
    const lineas = valid.map((i) => {
      const p = products.find((x) => x.id === i.id)!;
      return `• ${i.qty} x ${p.marca} ${p.nombre}${p.viscosidad ? ' ' + p.viscosidad : ''} (${i.size}) — ${gs(priceOf(i.id, i.size) * i.qty)}`;
    });
    const msg =
      `Hola, quiero hacer un pedido:\n\n${lineas.join('\n')}\n\n` +
      `Entrega: ${entrega === 'retiro' ? 'Retiro en local' : 'Delivery'}\n` +
      (entrega === 'delivery' && cliente.direccion ? `Dirección: ${cliente.direccion}\n` : '') +
      `Nombre: ${cliente.nombre}\nTeléfono: ${cliente.tel}\n` +
      `Total: ${gs(total)}`;
    return waLink(msg);
  };

  return (
    <CartContext.Provider
      value={{ items: valid, count, total, add, setQty, remove, clear, open, setOpen, entrega, setEntrega, checkoutUrl }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartCtx {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

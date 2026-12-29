import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SEED_PRODUCTS, type Product } from './catalogo';

const KEY = 'lubrimax_products_v1';

function load(): Product[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch { /* primera carga */ }
  return SEED_PRODUCTS;
}

function save(products: Product[]) {
  try { localStorage.setItem(KEY, JSON.stringify(products)); } catch { /* almacenamiento lleno */ }
}

interface Store {
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(load);

  useEffect(() => { save(products); }, [products]);

  const value: Store = {
    products,
    addProduct: (p) => setProducts((prev) => [...prev, p]),
    updateProduct: (p) => setProducts((prev) => prev.map((x) => (x.id === p.id ? p : x))),
    deleteProduct: (id) => setProducts((prev) => prev.filter((x) => x.id !== id)),
    resetCatalog: () => setProducts(SEED_PRODUCTS),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

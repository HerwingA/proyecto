import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './data/cart';
import { StoreProvider, useStore } from './data/store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Mayoristas } from './pages/Mayoristas';
import { Admin } from './pages/Admin';

function ScrollAndTitle() {
  const location = useLocation();
  const { setOpen } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
    const titles: Record<string, string> = {
      '/': 'LubriMax | Lubricantes y fluidos automotrices',
      '/tienda': 'Tienda | LubriMax',
      '/mayoristas': 'Mayoristas y Talleres | LubriMax',
      '/admin': 'Panel de Administración | LubriMax',
    };
    document.title = titles[location.pathname] ?? 'Producto | LubriMax';
  }, [location, setOpen]);

  return null;
}

function Shell() {
  const { products } = useStore();
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollAndTitle />
      <Header />
      <main className="flex-1 page-enter" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tienda" element={<Shop />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/mayoristas" element={<Mayoristas />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer products={products} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <CartBridge />
    </StoreProvider>
  );
}

function CartBridge() {
  const { products } = useStore();
  return (
    <CartProvider products={products}>
      <HashRouter>
        <Shell />
      </HashRouter>
    </CartProvider>
  );
}

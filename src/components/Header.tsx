import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Wrench } from 'lucide-react';
import { useCart } from '../data/cart';

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/tienda', label: 'Tienda' },
  { to: '/mayoristas', label: 'Mayoristas' },
];

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { setMenu(false); }, [location]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/tienda?q=${encodeURIComponent(q.trim())}`);
    setQ('');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <nav className="wrap flex h-16 items-center gap-3">
        <Link to="/" className="whitespace-nowrap font-display text-base font-bold sm:text-lg">
          <span className="text-amber">◆</span> LubriMax
        </Link>

        <div className="hidden gap-5 text-sm text-zinc-300 lg:flex lg:mx-auto">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'font-semibold text-amber' : 'transition hover:text-amber')}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <form onSubmit={submit} className="hidden md:block">
            <div className="relative">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder="Buscar…"
                aria-label="Buscar producto"
                className="field !w-44 !py-2 !pl-9"
              />
            </div>
          </form>

          <Link to="/admin" className="hidden p-2 text-zinc-400 transition hover:text-amber sm:block" aria-label="Panel de administración" title="Panel de administración">
            <Wrench size={20} />
          </Link>

          <button onClick={() => setOpen(true)} className="relative p-2 transition hover:text-amber" aria-label="Abrir carrito">
            <ShoppingBag size={20} />
            {count > 0 && (
              <b className="absolute -right-0.5 -top-0.5 rounded-full bg-amber px-1.5 text-[11px] text-ink">{count}</b>
            )}
          </button>

          <button onClick={() => setMenu(!menu)} className="p-2 lg:hidden" aria-label="Menú">
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menu && (
        <div className="border-t border-white/10 bg-ink/95 p-5 lg:hidden">
          <div className="flex flex-col gap-4 text-sm text-zinc-300">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'font-semibold text-amber' : 'hover:text-amber')}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/admin" className="text-zinc-500 hover:text-amber">Panel de administración</Link>
          </div>
          <form onSubmit={submit} className="mt-4 md:hidden">
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Buscar…" className="field" aria-label="Buscar producto" />
          </form>
        </div>
      )}
    </header>
  );
}

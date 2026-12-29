import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gs, type Product } from '../data/catalogo';
import { useCart } from '../data/cart';
import { Jug } from './ProductVisual';
import { Eye, ShoppingBag } from 'lucide-react';

export function ProductCard({ p }: { p: Product }) {
  const sizes = Object.keys(p.precios);
  const [size, setSize] = useState(sizes[0]);
  const { add, setOpen } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(p.id, size);
    setAdded(true);
    setOpen(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const openDetail = () => navigate(`/producto/${p.id}`);

  return (
    <article
      onClick={openDetail}
      className="card group relative flex cursor-pointer flex-col p-5 transition-all duration-300 hover:-translate-y-2 hover:border-amber/60 hover:shadow-glow"
    >
      <div className="studio relative flex h-52 items-center justify-center overflow-hidden rounded-xl">
        <Jug p={p} className="relative z-10 h-40 transition duration-500 group-hover:scale-110 group-hover:-rotate-3" />
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); openDetail(); }}
          className="absolute bottom-3 z-20 inline-flex items-center gap-2 rounded-full bg-ink/80 px-4 py-2 text-xs font-bold text-amber opacity-0 backdrop-blur-md transition duration-300 hover:bg-amber hover:text-ink group-hover:opacity-100"
        >
          <Eye size={14} /> Vista Rápida
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        {p.viscosidad && <span className="rounded bg-amber px-2 py-1 font-bold text-ink">{p.viscosidad}</span>}
        <span className="rounded border border-white/15 px-2 py-1 text-zinc-300">
          {p.motores.join(' / ') || 'Universal'}
        </span>
      </div>

      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-amber">{p.marca}</p>
      <h3 className="text-lg leading-tight">{p.nombre}</h3>
      <p className="text-xs text-zinc-500">{p.normas}</p>

      <div className="my-3 flex flex-wrap gap-1" onClick={(e) => e.stopPropagation()}>
        {sizes.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSize(k)}
            className={`chip !px-3 !py-1 !text-xs ${k === size ? 'on' : ''}`}
          >
            {k}
          </button>
        ))}
      </div>

      <p className="mb-3 mt-auto text-2xl font-bold">{gs(p.precios[size])}</p>
      {p.stock === 0 && <p className="mb-2 text-xs font-bold text-red-400">Sin stock — consultanos</p>}

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onAdd(); }}
        className="btn w-full !py-2.5 text-sm"
      >
        <ShoppingBag size={16} /> {added ? '✓ Agregado' : 'Agregar al carrito'}
      </button>
      <Link
        to={`/producto/${p.id}`}
        onClick={(e) => e.stopPropagation()}
        className="mt-3 text-center text-sm text-zinc-500 transition hover:text-amber"
      >
        Ver ficha técnica →
      </Link>
    </article>
  );
}

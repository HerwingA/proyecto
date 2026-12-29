import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X, Store, Truck } from 'lucide-react';
import { useCart } from '../data/cart';
import { gs, type Product } from '../data/catalogo';

export function CartDrawer({ products }: { products: Product[] }) {
  const { items, open, setOpen, setQty, remove, total, entrega, setEntrega, checkoutUrl, clear } = useCart();
  const [nombre, setNombre] = useState('');
  const [tel, setTel] = useState('');
  const [direccion, setDireccion] = useState('');

  if (!open) return null;

  const ready = items.length > 0 && nombre.trim() && tel.trim() && (entrega === 'retiro' || direccion.trim());

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-zinc-950 p-5 shadow-2xl"
        role="dialog"
        aria-label="Carrito"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl">Tu carrito</h2>
          <button onClick={() => setOpen(false)} className="p-2 text-2xl" aria-label="Cerrar carrito"><X size={22} /></button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 && (
            <div className="py-10 text-center text-zinc-400">
              <p>Tu carrito está vacío.</p>
              <Link to="/tienda" onClick={() => setOpen(false)} className="mt-4 inline-block text-amber hover:underline">Ir a la tienda →</Link>
            </div>
          )}
          {items.map((i, idx) => {
            const p = products.find((x) => x.id === i.id);
            if (!p) return null;
            return (
              <div key={`${i.id}-${i.size}`} className="glass flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <b className="block truncate text-sm">{p.marca} {p.nombre}{p.viscosidad ? ` ${p.viscosidad}` : ''}</b>
                  <p className="text-sm text-zinc-400">{i.size} · {gs(p.precios[i.size])}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button onClick={() => setQty(idx, -1)} className="chip !px-2.5 !py-1" aria-label="Quitar uno"><Minus size={14} /></button>
                  <span className="w-6 text-center font-bold">{i.qty}</span>
                  <button onClick={() => setQty(idx, 1)} className="chip !px-2.5 !py-1" aria-label="Sumar uno"><Plus size={14} /></button>
                  <button onClick={() => remove(idx)} className="p-1 text-zinc-500 transition hover:text-red-400" aria-label="Eliminar"><Trash2 size={16} /></button>
                </div>
              </div>
            );
          })}
        </div>

        {items.length > 0 && (
          <>
            <p className="flex justify-between py-4 text-xl font-bold">
              <span>Total</span>
              <span className="text-amber">{gs(total)}</span>
            </p>

            <div className="mb-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => setEntrega('retiro')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${entrega === 'retiro' ? 'border-amber bg-amber/10 text-amber' : 'border-white/15 text-zinc-300 hover:border-amber/50'}`}
              >
                <Store size={16} /> Retiro en local
              </button>
              <button
                onClick={() => setEntrega('delivery')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${entrega === 'delivery' ? 'border-amber bg-amber/10 text-amber' : 'border-white/15 text-zinc-300 hover:border-amber/50'}`}
              >
                <Truck size={16} /> Delivery
              </button>
            </div>

            <div className="mb-3 space-y-2">
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="field" placeholder="Tu nombre" aria-label="Tu nombre" />
              <input value={tel} onChange={(e) => setTel(e.target.value)} className="field" placeholder="Tu teléfono" aria-label="Tu teléfono" />
              {entrega === 'delivery' && (
                <input value={direccion} onChange={(e) => setDireccion(e.target.value)} className="field" placeholder="Dirección de entrega" aria-label="Dirección de entrega" />
              )}
            </div>

            <div className="space-y-2">
              {ready ? (
                <a
                  href={checkoutUrl({ nombre: nombre.trim(), tel: tel.trim(), direccion: direccion.trim() })}
                  target="_blank"
                  rel="noopener"
                  className="btn w-full !bg-[#25d366]"
                  onClick={() => clear()}
                >
                  Pedir por WhatsApp
                </a>
              ) : (
                <button type="button" disabled className="btn w-full !bg-[#25d366]">
                  Pedir por WhatsApp
                </button>
              )}
              <button type="button" onClick={clear} className="btn-dark w-full text-sm">Vaciar carrito</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

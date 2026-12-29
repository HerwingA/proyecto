import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../data/store';
import { BRANDS, CAT_LABEL, PRESENTACIONES, VISCOSIDADES, type Categoria, type Motor, type Product } from '../data/catalogo';
import { Lock, Plus, Pencil, Trash2, X, Save, RotateCcw } from 'lucide-react';

const KEY_NAME = 'lubrimax_admin_ok';
const ADMIN_PASS = 'lubrimax2026';

type Precios = Record<string, string>;

const blank = (): Product => ({
  id: '',
  nombre: '',
  categoria: 'sintetico',
  viscosidad: '',
  motores: [],
  normas: '',
  precios: { '1L': 0 },
  marca: BRANDS[0],
  api: '',
  acea: '',
  inflamacion: '',
  stock: 0,
  destacado: false,
});

function Editor({ initial, onDone }: { initial: Product; onDone: () => void }) {
  const { addProduct, updateProduct } = useStore();
  const isNew = !initial.id;
  const [p, setP] = useState<Product>(initial);
  const [precios, setPrecios] = useState<Precios>(
    Object.fromEntries(Object.entries(initial.precios).map(([k, v]) => [k, String(v)]))
  );
  const [error, setError] = useState('');
  const [stock, setStock] = useState(String(initial.stock));

  const upd = (patch: Partial<Product>) => setP({ ...p, ...patch });

  const toggleMotor = (m: Motor) =>
    upd({ motores: p.motores.includes(m) ? p.motores.filter((x) => x !== m) : [...p.motores, m] });

  const togglePrecio = (s: string) =>
    setPrecios((prev) => {
      const next = { ...prev };
      if (s in next) delete next[s]; else next[s] = '0';
      return next;
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!p.nombre.trim() || !p.marca) { setError('Completá al menos el nombre y la marca.'); return; }
    const activos = Object.entries(precios).filter(([, v]) => v !== '' && Number(v) > 0);
    if (!activos.length) { setError('Marcá al menos una presentación con precio mayor a 0.'); return; }
    const product: Product = {
      ...p,
      id: p.id || `c${Date.now().toString(36)}`,
      precios: Object.fromEntries(activos.map(([k, v]) => [k, Number(v)])),
      stock: Math.max(0, Number(stock) || 0),
    };
    if (isNew) addProduct(product); else updateProduct(product);
    onDone();
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">{isNew ? 'Nuevo producto' : 'Editar producto'}</h2>
        <button type="button" onClick={onDone} className="p-2 text-zinc-400 hover:text-amber" aria-label="Cancelar"><X size={20} /></button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="label">Nombre *</span>
          <input className="field" value={p.nombre} onChange={(e) => upd({ nombre: e.target.value })} required />
        </label>
        <label className="block">
          <span className="label">Marca</span>
          <select className="field" value={p.marca} onChange={(e) => upd({ marca: e.target.value })}>
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="label">Categoría</span>
          <select className="field" value={p.categoria} onChange={(e) => upd({ categoria: e.target.value as Categoria })}>
            {(Object.keys(CAT_LABEL) as Categoria[]).map((c) => <option key={c} value={c}>{CAT_LABEL[c]}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="label">Viscosidad</span>
          <select className="field" value={p.viscosidad} onChange={(e) => upd({ viscosidad: e.target.value })}>
            <option value="">Sin viscosidad (fluido/aditivo)</option>
            {VISCOSIDADES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="label">Norma API</span>
          <input className="field" value={p.api} onChange={(e) => upd({ api: e.target.value })} placeholder="SP, SN, CI-4…" />
        </label>
        <label className="block">
          <span className="label">Norma ACEA / JASO</span>
          <input className="field" value={p.acea} onChange={(e) => upd({ acea: e.target.value })} placeholder="C3, A3/B4, JASO MA2…" />
        </label>
        <label className="block">
          <span className="label">Punto de inflamación</span>
          <input className="field" value={p.inflamacion} onChange={(e) => upd({ inflamacion: e.target.value })} placeholder="230 °C" />
        </label>
        <label className="block">
          <span className="label">Normas (texto libre)</span>
          <input className="field" value={p.normas} onChange={(e) => upd({ normas: e.target.value })} placeholder="API SP · ACEA C3" />
        </label>
        <label className="block">
          <span className="label">Stock (unidades)</span>
          <input type="number" min={0} className="field" value={stock} onChange={(e) => setStock(e.target.value)} />
        </label>
      </div>

      <div>
        <span className="label">Tipo de motor</span>
        <div className="flex flex-wrap gap-2">
          {(['Nafta', 'Diésel', 'Híbrido'] as Motor[]).map((m) => (
            <button key={m} type="button" onClick={() => toggleMotor(m)} className={`chip !px-3 !py-1 ${p.motores.includes(m) ? 'on' : ''}`}>{m}</button>
          ))}
        </div>
      </div>

      <div>
        <span className="label">Presentaciones y precios (Gs.) *</span>
        <div className="grid gap-2 sm:grid-cols-4">
          {PRESENTACIONES.map((s) => (
            <label key={s} className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition ${(s in precios) ? 'border-amber bg-amber/5' : 'border-white/15'}`}>
              <input type="checkbox" checked={s in precios} onChange={() => togglePrecio(s)} className="accent-amber" />
              <span className="text-sm font-bold">{s}</span>
              {(s in precios) && (
                <input
                  type="number"
                  min={0}
                  step={1000}
                  className="w-full border-b border-white/20 bg-transparent text-right text-sm focus:border-amber focus:outline-none"
                  value={precios[s]}
                  onChange={(e) => setPrecios({ ...precios, [s]: e.target.value })}
                  aria-label={`Precio ${s}`}
                />
              )}
            </label>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={!!p.destacado} onChange={(e) => upd({ destacado: e.target.checked })} className="accent-amber" />
        Mostrar en Destacados de la portada
      </label>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-2">
        <button className="btn flex-1"><Save size={18} /> Guardar</button>
        <button type="button" onClick={onDone} className="btn-dark">Cancelar</button>
      </div>
    </form>
  );
}

export function Admin() {
  const { products, deleteProduct, resetCatalog } = useStore();
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(KEY_NAME) === '1');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  if (!authed) {
    return (
      <div className="wrap flex min-h-[70vh] items-center justify-center pb-20 pt-24">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pass === ADMIN_PASS) { sessionStorage.setItem(KEY_NAME, '1'); setAuthed(true); }
            else setError('Clave incorrecta.');
          }}
          className="glass w-full max-w-sm space-y-4 p-8 text-center shadow-glow"
        >
          <Lock size={36} className="mx-auto text-amber" />
          <h1 className="text-2xl">Panel de Administración</h1>
          <p className="text-sm text-zinc-400">Acceso restringido. Ingresá la clave para gestionar el catálogo.</p>
          <input
            type="password"
            className="field text-center"
            placeholder="Clave de acceso"
            value={pass}
            onChange={(e) => { setPass(e.target.value); setError(''); }}
            autoFocus
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button className="btn w-full">Ingresar</button>
          <p className="text-xs text-zinc-600">Demo: la clave es lubrimax2026</p>
        </form>
      </div>
    );
  }

  return (
    <div className="wrap pb-20 pt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl">Panel de Administración</h1>
          <p className="text-sm text-zinc-400">Gestioná productos, precios y stock. Los cambios se guardan en este navegador.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEditing(blank())} className="btn !py-2.5"><Plus size={18} /> Nuevo producto</button>
          <button
            onClick={() => { if (confirm('¿Restaurar el catálogo de ejemplo? Se perderán los cambios guardados.')) resetCatalog(); }}
            className="btn-dark !py-2.5"
            title="Restaurar catálogo de ejemplo"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {editing && <div className="mb-8"><Editor initial={editing} onDone={() => setEditing(null)} /></div>}

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-zinc-400">
              <th className="p-4">Producto</th>
              <th className="p-4">Marca</th>
              <th className="p-4">Viscosidad</th>
              <th className="p-4">Presentaciones</th>
              <th className="p-4">Desde</th>
              <th className="p-4">Stock</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5 transition hover:bg-white/[0.03]">
                <td className="p-4 font-semibold">
                  {p.nombre}
                  {p.destacado && <span className="ml-2 rounded bg-amber/20 px-1.5 py-0.5 text-[10px] font-bold text-amber">DESTACADO</span>}
                </td>
                <td className="p-4">{p.marca}</td>
                <td className="p-4">{p.viscosidad || '—'}</td>
                <td className="p-4 text-zinc-400">{Object.keys(p.precios).join(', ')}</td>
                <td className="p-4 font-bold text-amber">
                  {'₲ ' + Math.min(...Object.values(p.precios)).toLocaleString('es-PY')}
                </td>
                <td className="p-4">
                  {p.stock > 0 ? <span className="text-zinc-300">{p.stock} u.</span> : <span className="font-semibold text-red-400">Sin stock</span>}
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => { setEditing(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="p-2 text-zinc-400 transition hover:text-amber" aria-label={`Editar ${p.nombre}`}><Pencil size={16} /></button>
                    <button onClick={() => setConfirmId(p.id)} className="p-2 text-zinc-400 transition hover:text-red-400" aria-label={`Eliminar ${p.nombre}`}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmId && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="card max-w-sm p-6 text-center">
            <h3 className="text-xl">¿Eliminar producto?</h3>
            <p className="mt-2 text-sm text-zinc-400">Esta acción no se puede deshacer en este navegador.</p>
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => { deleteProduct(confirmId); setConfirmId(null); }}
                className="btn flex-1 !bg-red-500 !text-white"
              >
                Eliminar
              </button>
              <button onClick={() => setConfirmId(null)} className="btn-dark flex-1">Cancelar</button>
            </div>
          </div>
        </div>
      )}

      <p className="mt-6 text-sm text-zinc-500">
        <Link to="/tienda" className="text-amber hover:underline">Ver la tienda</Link> para revisar los cambios en vivo.
      </p>
    </div>
  );
}

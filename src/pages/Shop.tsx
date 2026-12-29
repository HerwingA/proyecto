import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BRANDS, CAT_LABEL, MOTORES, PRESENTACIONES, VISCOSIDADES, gs, type Categoria, type Motor } from '../data/catalogo';
import { useStore } from '../data/store';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, X } from 'lucide-react';

type Sort = 'destacados' | 'precio-asc' | 'precio-desc' | 'nombre';

interface Filters {
  marca: string;
  visco: string;
  motor: string;
  envase: string;
  cat: string;
  q: string;
  min: string;
  max: string;
}

const EMPTY: Filters = { marca: '', visco: '', motor: '', envase: '', cat: '', q: '', min: '', max: '' };

function FilterGroup({ label, options, value, onChange }: {
  label: string;
  options: [string, string][];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map(([val, text]) => (
          <button
            key={val || 'all'}
            type="button"
            onClick={() => onChange(val)}
            className={`chip !px-3 !py-1 ${value === val ? 'on' : ''}`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Shop() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState<Sort>('destacados');
  const [showFilters, setShowFilters] = useState(false);

  const f: Filters = {
    marca: params.get('marca') ?? '',
    visco: params.get('visco') ?? '',
    motor: params.get('motor') ?? '',
    envase: params.get('envase') ?? '',
    cat: params.get('cat') ?? '',
    q: params.get('q') ?? '',
    min: params.get('min') ?? '',
    max: params.get('max') ?? '',
  };

  const setF = (patch: Partial<Filters>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v); else next.delete(k);
    }
    setParams(next, { replace: true });
  };

  const reset = () => { setParams(new URLSearchParams(), { replace: true }); setSort('destacados'); };

  const filtered = useMemo(() => {
    const min = Number(f.min) || 0;
    const max = Number(f.max) || Infinity;
    const q = f.q.toLowerCase();

    const out = products.filter((p) => {
      const precios = Object.entries(p.precios);
      const matchesSize = !f.envase || precios.some(([k]) => k === f.envase);
      const matchesPrice = precios.some(([, v]) => v >= min && v <= max);
      if (!matchesSize || !matchesPrice) return false;
      if (f.marca && p.marca !== f.marca) return false;
      if (f.visco && p.viscosidad !== f.visco) return false;
      if (f.motor && !p.motores.includes(f.motor as Motor)) return false;
      if (f.cat && p.categoria !== f.cat) return false;
      if (q && !`${p.marca} ${p.nombre} ${p.viscosidad} ${p.normas} ${CAT_LABEL[p.categoria]}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const minPrice = (p: (typeof out)[number]) => Math.min(...Object.values(p.precios));
    if (sort === 'precio-asc') out.sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === 'precio-desc') out.sort((a, b) => minPrice(b) - minPrice(a));
    if (sort === 'nombre') out.sort((a, b) => a.nombre.localeCompare(b.nombre));
    return out;
  }, [products, f, sort]);

  const activeCount = Object.values(f).filter(Boolean).length;
  const all = (arr: readonly string[]) => ['', ...arr];

  const sidebar = (
    <div className="space-y-5">
      <FilterGroup
        label="Marca"
        options={all(BRANDS).map((b) => [b, b || 'Todas'])}
        value={f.marca}
        onChange={(v) => setF({ marca: v })}
      />
      <FilterGroup
        label="Viscosidad"
        options={all(VISCOSIDADES).map((v) => [v, v || 'Todas'])}
        value={f.visco}
        onChange={(v) => setF({ visco: v })}
      />
      <FilterGroup
        label="Tipo de motor"
        options={all(MOTORES).map((m) => [m, m || 'Todos'])}
        value={f.motor}
        onChange={(v) => setF({ motor: v })}
      />
      <FilterGroup
        label="Envase"
        options={all(PRESENTACIONES).map((s) => [s, s || 'Todos'])}
        value={f.envase}
        onChange={(v) => setF({ envase: v })}
      />
      <FilterGroup
        label="Categoría"
        options={[['', 'Todas'], ...(Object.keys(CAT_LABEL) as Categoria[]).map((c) => [c, CAT_LABEL[c]] as [string, string])]}
        value={f.cat}
        onChange={(v) => setF({ cat: v })}
      />

      <div>
        <p className="label">Rango de precio (₲)</p>
        <div className="flex gap-2">
          <input
            type="number"
            min={0}
            step={10000}
            value={f.min}
            onChange={(e) => setF({ min: e.target.value })}
            className="field"
            placeholder="Desde"
            aria-label="Precio mínimo"
          />
          <input
            type="number"
            min={0}
            step={10000}
            value={f.max}
            onChange={(e) => setF({ max: e.target.value })}
            className="field"
            placeholder="Hasta"
            aria-label="Precio máximo"
          />
        </div>
      </div>

      <button onClick={reset} className="chip w-full">Limpiar filtros</button>
    </div>
  );

  return (
    <div className="wrap pb-20 pt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl">Tienda</h1>
          <p className="text-xs text-zinc-500">Catálogo de ejemplo: marcas, nombres, normas y precios son ficticios.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(true)} className="btn-dark !py-2 lg:hidden">
            <SlidersHorizontal size={16} /> Filtros {activeCount > 0 && `(${activeCount})`}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field !w-auto" aria-label="Ordenar por">
            <option value="destacados">Destacados</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="nombre">Nombre A–Z</option>
          </select>
        </div>
      </div>

      {f.q && (
        <p className="mb-4 text-sm text-zinc-400">
          Resultados para <b className="text-amber">“{f.q}”</b>{' '}
          <button onClick={() => setF({ q: '' })} className="ml-1 text-amber hover:underline">quitar</button>
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="glass sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto p-5 lg:block">
          {sidebar}
        </aside>

        {/* Filtros móviles */}
        {showFilters && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="flex-1 bg-black/60" onClick={() => setShowFilters(false)} />
            <div className="w-80 max-w-[85vw] overflow-y-auto border-l border-white/10 bg-zinc-950 p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl">Filtros</h2>
                <button onClick={() => setShowFilters(false)} aria-label="Cerrar filtros"><X size={22} /></button>
              </div>
              {sidebar}
            </div>
          </div>
        )}

        <div>
          <p className="mb-4 text-sm text-zinc-500" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </p>
          {filtered.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-zinc-300">No hay productos con esos filtros.</p>
              <button onClick={reset} className="btn mt-4">Limpiar filtros</button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

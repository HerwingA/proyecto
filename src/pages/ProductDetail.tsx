import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CAT_DESC, CAT_LABEL, VEHICLES, YEARS, gs, waLink, sugerirViscosidad, type Product } from '../data/catalogo';
import { useStore } from '../data/store';
import { useCart } from '../data/cart';
import { StudioShot, Jug } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import { ShoppingBag, Check, ArrowLeft } from 'lucide-react';

function compatibles(p: Product): string[] {
  if (!p.viscosidad) return [];
  const out: string[] = [];
  for (const [tipo, marcas] of Object.entries(VEHICLES)) {
    if ((tipo === 'Moto') !== (p.categoria === 'moto')) continue;
    for (const [marca, modelos] of Object.entries(marcas)) {
      for (const { modelo, combustible } of modelos) {
        const anios = YEARS.filter((y) => sugerirViscosidad(tipo, combustible, y) === p.viscosidad);
        if (!anios.length) continue;
        const desde = anios[anios.length - 1];
        const hasta = anios[0];
        const rango =
          desde === YEARS[YEARS.length - 1] && hasta === YEARS[0]
            ? ''
            : hasta === YEARS[0]
              ? ` (${desde} en adelante)`
              : desde === YEARS[YEARS.length - 1]
                ? ` (hasta ${hasta})`
                : ` (${desde}–${hasta})`;
        out.push(`${marca} ${modelo}${rango}`);
      }
    }
  }
  return out;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useStore();
  const { add, setOpen } = useCart();
  const p = products.find((x) => x.id === id);

  const sizes = p ? Object.keys(p.precios) : [];
  const [size, setSize] = useState(sizes[0] ?? '1L');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (p) setSize(Object.keys(p.precios)[0]);
  }, [id, p]);

  if (!p) {
    return (
      <div className="wrap pb-20 pt-32 text-center">
        <p className="text-xl">Producto no encontrado.</p>
        <Link to="/tienda" className="btn mt-6 inline-flex">Volver a la tienda</Link>
      </div>
    );
  }

  const comps = compatibles(p);
  const related = products.filter((x) => x.id !== p.id && x.categoria === p.categoria).slice(0, 4);
  const relacionados = related.length ? related : products.filter((x) => x.id !== p.id).slice(0, 4);

  const specs: [string, string][] = [
    ['Marca', p.marca],
    ['Tipo', CAT_LABEL[p.categoria]],
    ['Viscosidad', p.viscosidad || 'No aplica'],
    ['Motor', p.motores.join(', ') || 'No aplica'],
    ['Norma API', p.api],
    ['Norma ACEA', p.acea],
    ['Punto de inflamación', p.inflamacion],
    ['Presentaciones', sizes.join(', ')],
  ];

  const onAdd = () => {
    add(p.id, size);
    setAdded(true);
    setOpen(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="wrap pb-20 pt-24">
      <p className="mb-5 flex items-center gap-2 text-sm text-zinc-500">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 transition hover:text-amber">
          <ArrowLeft size={14} /> Volver
        </button>
        <span>/</span>
        <Link to="/tienda" className="transition hover:text-amber">Tienda</Link>
        <span>/</span>
        <span className="text-zinc-300">{p.nombre}</span>
      </p>

      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="group glass carbon relative overflow-hidden p-4">
          <StudioShot p={p} tall />
          <p className="mt-3 text-center text-xs text-zinc-500">Imagen ilustrativa del envase</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber">{p.marca}</p>
          <h1 className="mt-1 text-4xl leading-tight">
            {p.nombre}{p.viscosidad ? ` ${p.viscosidad}` : ''}
          </h1>
          <p className="mt-2 text-zinc-300">{CAT_DESC[p.categoria]}</p>
          <p className="mt-3 text-sm text-zinc-400">{p.normas}</p>

          <div className="mt-8">
            <p className="label">Presentación</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSize(k)}
                  className={`chip !px-5 !py-2.5 ${k === size ? 'on' : ''}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-4xl font-bold text-amber">{gs(p.precios[size])}</p>
          <p className="text-xs text-zinc-500">
            {p.stock > 0 ? `Stock disponible: ${p.stock} unidades` : 'Sin stock — consultanos por WhatsApp'}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={onAdd} className="btn flex-1">
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
              {added ? 'Agregado al carrito' : 'Agregar al carrito'}
            </button>
            <a
              href={waLink(`Hola, me interesa ${p.marca} ${p.nombre}${p.viscosidad ? ' ' + p.viscosidad : ''} (${size}).`)}
              target="_blank"
              rel="noopener"
              className="btn-dark flex-1 !bg-[#25d366] !text-ink !border-transparent hover:!brightness-110"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-4 text-2xl">Ficha técnica</h2>
          <table className="w-full text-sm">
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k} className="border-t border-white/10">
                  <th className="py-2.5 pr-3 text-left font-normal text-zinc-400">{k}</th>
                  <td className="font-medium">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-zinc-500">Datos de ejemplo: cargá los de la ficha oficial del fabricante.</p>
        </div>

        <div className="card p-6">
          <h2 className="mb-4 text-2xl">Vehículos compatibles</h2>
          {comps.length ? (
            <ul className="grid gap-1.5 text-sm sm:grid-cols-2">
              {comps.map((c) => (
                <li key={c} className="flex items-center gap-2 text-zinc-300">
                  <Check size={14} className="shrink-0 text-amber" /> {c}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-300">Consultá con un asesor según tu vehículo.</p>
          )}
          <p className="mt-4 text-xs text-zinc-500">
            Orientativo, por viscosidad y tipo de motor. Confirmá la norma en el manual.
          </p>
          <a
            href={waLink(`Hola, ¿${p.marca} ${p.nombre} ${p.viscosidad} sirve para mi vehículo?`)}
            target="_blank"
            rel="noopener"
            className="chip mt-4 inline-block"
          >
            Confirmar por WhatsApp
          </a>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl sm:text-3xl">Productos relacionados</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relacionados.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>
    </div>
  );
}

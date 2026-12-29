import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BRANDS, VEHICLES, YEARS, sugerirViscosidad, type Categoria, type Motor } from '../data/catalogo';
import { useStore } from '../data/store';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { ChevronDown } from 'lucide-react';

const CATEGORIES: [Categoria, string, string, string][] = [
  ['sintetico', 'Aceites Sintéticos', 'Máxima protección para motores modernos', 'md:col-span-2 md:row-span-2'],
  ['semi', 'Semi-Sintéticos', 'Equilibrio entre precio y rendimiento', 'md:col-span-2'],
  ['moto', 'Aceites para Moto', '4T con embrague húmedo', ''],
  ['fluido', 'Transmisión y Frenos', 'ATF, caja y DOT 4', ''],
  ['aditivo', 'Aditivos de Alto Rendimiento', 'Limpieza de inyectores y tratamiento de motor', 'md:col-span-4'],
];

const BIG = ['SYN', 'SEMI', '4T', 'DOT', '+'];

function VehicleFinder() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [anio, setAnio] = useState('');
  const [resultado, setResultado] = useState<{ visco: string; auto: string; tipo: string } | null>(null);

  const marcas = tipo ? Object.keys(VEHICLES[tipo]) : [];
  const modelos = useMemo(
    () => (tipo && marca ? VEHICLES[tipo][marca].map((m) => m.modelo) : []),
    [tipo, marca]
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipo || !marca || !modelo || !anio) return;
    const combustible = VEHICLES[tipo][marca].find((m) => m.modelo === modelo)!.combustible;
    const visco = sugerirViscosidad(tipo, combustible, Number(anio));
    const auto = `${marca} ${modelo} ${anio}`;
    setResultado({ visco, auto, tipo });
  };

  const verProductos = () => {
    if (!resultado) return;
    const params = new URLSearchParams({ visco: resultado.visco });
    if (resultado.tipo === 'Moto') params.set('cat', 'moto');
    navigate(`/tienda?${params.toString()}`);
  };

  return (
    <div className="glass mt-10 p-4 shadow-glow sm:p-6">
      <h2 className="mb-4 text-xl">Buscador de Lubricante por Vehículo</h2>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <select value={tipo} onChange={(e) => { setTipo(e.target.value); setMarca(''); setModelo(''); setAnio(''); setResultado(null); }} className="field" aria-label="Tipo de vehículo">
          <option value="">Tipo de vehículo</option>
          {Object.keys(VEHICLES).map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={marca} onChange={(e) => { setMarca(e.target.value); setModelo(''); setAnio(''); setResultado(null); }} className="field" disabled={!tipo} aria-label="Marca">
          <option value="">Marca</option>
          {marcas.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={modelo} onChange={(e) => { setModelo(e.target.value); setAnio(''); setResultado(null); }} className="field" disabled={!marca} aria-label="Modelo">
          <option value="">Modelo</option>
          {modelos.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={anio} onChange={(e) => { setAnio(e.target.value); setResultado(null); }} className="field" disabled={!modelo} aria-label="Año">
          <option value="">Año</option>
          {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <button className="btn">Encontrar mi Aceite</button>
      </form>

      {resultado && (
        <div className="mt-4 rounded-xl border border-amber/50 bg-amber/10 p-4">
          <p className="text-lg">
            Sugerencia para <b>{resultado.auto}</b>: <b className="text-amber">{resultado.visco}</b>
          </p>
          <p className="text-sm text-zinc-300">Orientativa. Confirmá viscosidad y norma en el manual antes de comprar.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={verProductos} className="btn !py-2">Ver productos compatibles</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Home() {
  const { products } = useStore();

  return (
    <>
      {/* HERO */}
      <section className="carbon relative overflow-hidden pb-16 pt-28">
        <div className="fluid absolute inset-0" />
        <div className="glow-amber left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 opacity-40" />
        <div className="wrap relative">
          <p className="mb-4 font-medium text-amber">Tecnología sintética de alto rendimiento</p>
          <h1 className="max-w-3xl text-4xl leading-tight sm:text-6xl">
            Máxima Protección y Potencia para tu <span className="text-amber">Motor</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-300">
            Aceites que resisten el calor extremo, reducen la fricción desde el arranque y ayudan a tu motor a
            rendir más, kilómetro tras kilómetro.
          </p>
          <VehicleFinder />
        </div>
      </section>

      {/* MARCAS */}
      <section className="overflow-hidden border-y border-white/10 bg-zinc-950 py-8">
        <h2 className="sr-only">Marcas</h2>
        <div className="track">
          {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
            <Link
              key={`${b}-${i}`}
              to={`/tienda?marca=${encodeURIComponent(b)}`}
              className="whitespace-nowrap px-10 font-display text-2xl font-bold uppercase text-zinc-600 transition hover:text-amber"
            >
              {b}
            </Link>
          ))}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="wrap py-16">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="mb-1 text-3xl sm:text-4xl">Destacados</h2>
              <p className="text-xs text-zinc-500">Productos y precios de ejemplo</p>
            </div>
            <Link to="/tienda" className="chip">Ver más productos →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.filter((p) => p.destacado).slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </Reveal>
      </section>

      {/* CATEGORÍAS */}
      <section className="wrap pb-20">
        <Reveal>
          <h2 className="mb-6 text-3xl sm:text-4xl">Categorías</h2>
          <div className="grid auto-rows-[180px] gap-4 md:grid-cols-4">
            {CATEGORIES.map(([id, titulo, desc, cls], i) => (
              <Link
                key={id}
                to={`/tienda?cat=${id}`}
                className={`glass group relative flex cursor-pointer flex-col justify-end overflow-hidden p-6 text-left transition hover:-translate-y-1 hover:border-amber ${cls}`}
              >
                <span className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gradient-to-br from-amber/50 to-amber-900/5 blur-2xl transition duration-500 group-hover:scale-150" />
                <span className="absolute right-5 top-4 font-display text-5xl text-white/10">{BIG[i]}</span>
                <h3 className="relative text-2xl">{titulo}</h3>
                <p className="relative text-sm text-zinc-300">{desc}</p>
                <span className="relative mt-2 text-sm font-bold text-amber">Ver más →</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}

export type { Motor };

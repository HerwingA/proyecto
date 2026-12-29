import type { Product } from '../data/catalogo';
import { CAT_LABEL } from '../data/catalogo';

const JUG_COLORS: Record<string, string> = {
  sintetico: '#23262d',
  semi: '#3a3f48',
  moto: '#5b1d1d',
  fluido: '#173247',
  aditivo: '#4a3510',
};

const SHORT: Partial<Record<string, string>> = {
  'ATF Multivehículo': 'ATF',
  'Líquido de Frenos': 'DOT 4',
  'Limpia Inyectores': 'ADD',
};

export function Jug({ p, className = '' }: { p: Product; className?: string }) {
  const label = p.viscosidad || SHORT[p.nombre] || 'OIL';
  return (
    <svg viewBox="0 0 120 150" className={className} role="img" aria-label={`Envase de ${p.nombre}`}>
      <defs>
        <linearGradient id={`body-${p.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <rect x="68" y="4" width="28" height="18" rx="3" fill="#FFB21A" />
      <path
        d="M24 38Q28 20 55 20H100Q108 22 108 34V138Q108 146 98 146H22Q12 146 12 136V56Z"
        fill={JUG_COLORS[p.categoria] ?? '#23262d'}
        stroke="#9aa3ae"
      />
      <path
        d="M24 38Q28 20 55 20H100Q108 22 108 34V138Q108 146 98 146H22Q12 146 12 136V56Z"
        fill={`url(#body-${p.id})`}
      />
      <path d="M32 46L52 30H65L38 54Z" fill="#0a0b0d" />
      <rect x="22" y="68" width="76" height="56" rx="6" fill="#FFB21A" />
      <text x="60" y="102" textAnchor="middle" fontFamily="Chakra Petch" fontWeight="700" fontSize="18" fill="#0a0b0d">
        {label}
      </text>
    </svg>
  );
}

// Contenedor estilo "foto de estudio": fondo radial + reflejo en el piso
export function StudioShot({ p, tall = false }: { p: Product; tall?: boolean }) {
  return (
    <div className={`studio relative overflow-hidden rounded-2xl flex items-center justify-center ${tall ? 'h-80 sm:h-96' : 'h-52'}`}>
      <Jug p={p} className={`relative z-10 transition duration-500 ${tall ? 'h-72 sm:h-80' : 'h-40'}`} />
    </div>
  );
}

export function CategoryBadge({ p }: { p: Product }) {
  return <span className="rounded bg-amber px-2 py-1 text-xs font-bold text-ink">{CAT_LABEL[p.categoria]}</span>;
}

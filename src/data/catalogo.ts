// ============================================================
// tipos y datos del catálogo
// ============================================================

export type Motor = 'Nafta' | 'Diésel' | 'Híbrido';
export type Categoria = 'sintetico' | 'semi' | 'moto' | 'fluido' | 'aditivo';

export interface Product {
  id: string;
  nombre: string;
  categoria: Categoria;
  viscosidad: string; // '' para fluidos/aditivos
  motores: Motor[];
  normas: string;
  precios: Record<string, number>; // presentación -> precio en Gs.
  marca: string;
  api: string;
  acea: string;
  inflamacion: string; // punto de inflamación
  stock: number;
  destacado?: boolean;
}

export const BRANDS = ['Mobil 1', 'Castrol', 'Motul', 'Shell', 'Liqui Moly', 'Valvoline'];

export const CAT_LABEL: Record<Categoria, string> = {
  sintetico: 'Sintético',
  semi: 'Semi-sintético',
  moto: 'Moto 4T',
  fluido: 'Fluido',
  aditivo: 'Aditivo',
};

export const CAT_DESC: Record<Categoria, string> = {
  sintetico: 'Motores modernos, turbo o de uso exigente.',
  semi: 'Uso diario y trabajo, si el manual lo permite.',
  moto: 'Motos 4T con embrague húmedo.',
  fluido: 'Según la especificación que pida el manual.',
  aditivo: 'Mantenimiento preventivo, siguiendo la etiqueta.',
};

export const PRESENTACIONES = ['1L', '4L', '5L', '20L'] as const;
export const VISCOSIDADES = ['0W-20', '5W-30', '5W-40', '10W-40', '15W-40'];
export const MOTORES: Motor[] = ['Nafta', 'Diésel', 'Híbrido'];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'p1', nombre: 'Ultra Synth Híbrido', categoria: 'sintetico', viscosidad: '0W-20',
    motores: ['Nafta', 'Híbrido'], normas: 'API SP · ILSAC GF-6',
    precios: { '1L': 95000, '4L': 340000, '20L': 1550000 },
    marca: 'Mobil 1', api: 'SP', acea: 'ILSAC GF-6', inflamacion: '228 °C', stock: 24, destacado: true,
  },
  {
    id: 'p2', nombre: 'Ultra Synth C3', categoria: 'sintetico', viscosidad: '5W-30',
    motores: ['Nafta', 'Diésel', 'Híbrido'], normas: 'API SP · ACEA C3',
    precios: { '1L': 85000, '4L': 310000, '5L': 375000, '20L': 1350000 },
    marca: 'Castrol', api: 'SP', acea: 'C3', inflamacion: '236 °C', stock: 30, destacado: true,
  },
  {
    id: 'p3', nombre: 'Performance Synth', categoria: 'sintetico', viscosidad: '5W-40',
    motores: ['Nafta', 'Diésel'], normas: 'API SP · ACEA A3/B4',
    precios: { '1L': 80000, '4L': 295000, '20L': 1280000 },
    marca: 'Motul', api: 'SP', acea: 'A3/B4', inflamacion: '242 °C', stock: 18, destacado: true,
  },
  {
    id: 'p4', nombre: 'Road Semi-Synth', categoria: 'semi', viscosidad: '10W-40',
    motores: ['Nafta', 'Diésel'], normas: 'API SN · ACEA A3/B4',
    precios: { '1L': 55000, '4L': 200000, '20L': 880000 },
    marca: 'Shell', api: 'SN', acea: 'A3/B4', inflamacion: '218 °C', stock: 40,
  },
  {
    id: 'p5', nombre: 'Heavy Duty Diésel', categoria: 'semi', viscosidad: '15W-40',
    motores: ['Diésel'], normas: 'API CI-4 · ACEA E7',
    precios: { '1L': 58000, '4L': 210000, '20L': 920000 },
    marca: 'Valvoline', api: 'CI-4', acea: 'E7', inflamacion: '226 °C', stock: 22,
  },
  {
    id: 'p6', nombre: 'Moto Racing 4T', categoria: 'moto', viscosidad: '10W-40',
    motores: ['Nafta'], normas: 'API SN · JASO MA2',
    precios: { '1L': 65000, '4L': 240000, '20L': 1050000 },
    marca: 'Liqui Moly', api: 'SN', acea: 'JASO MA2', inflamacion: '230 °C', stock: 15, destacado: true,
  },
  {
    id: 'p7', nombre: 'ATF Multivehículo', categoria: 'fluido', viscosidad: '',
    motores: [], normas: 'Verificar especificación de caja',
    precios: { '1L': 70000, '4L': 260000, '20L': 1150000 },
    marca: 'Castrol', api: '—', acea: '—', inflamacion: '190 °C', stock: 35,
  },
  {
    id: 'p8', nombre: 'Líquido de Frenos', categoria: 'fluido', viscosidad: '',
    motores: [], normas: 'DOT 4',
    precios: { '1L': 60000 },
    marca: 'Motul', api: '—', acea: 'DOT 4', inflamacion: '230 °C', stock: 50,
  },
  {
    id: 'p9', nombre: 'Limpia Inyectores', categoria: 'aditivo', viscosidad: '',
    motores: ['Nafta'], normas: 'Uso en tanque',
    precios: { '1L': 90000 },
    marca: 'Liqui Moly', api: '—', acea: '—', inflamacion: '63 °C', stock: 28, destacado: true,
  },
];

// Base de vehículos del buscador (N nafta, D diésel, H híbrido)
export const VEHICLES: Record<string, Record<string, { modelo: string; combustible: Motor }[]>> = {
  Auto: {
    Toyota: [
      { modelo: 'Corolla', combustible: 'Nafta' },
      { modelo: 'Yaris', combustible: 'Nafta' },
      { modelo: 'Prius', combustible: 'Híbrido' },
    ],
    Volkswagen: [{ modelo: 'Gol', combustible: 'Nafta' }, { modelo: 'Polo', combustible: 'Nafta' }],
    Chevrolet: [{ modelo: 'Onix', combustible: 'Nafta' }],
    Hyundai: [{ modelo: 'HB20', combustible: 'Nafta' }, { modelo: 'Accent', combustible: 'Nafta' }],
    Kia: [{ modelo: 'Picanto', combustible: 'Nafta' }, { modelo: 'Rio', combustible: 'Nafta' }],
  },
  'Camioneta / SUV': {
    Toyota: [
      { modelo: 'Hilux', combustible: 'Diésel' },
      { modelo: 'Fortuner', combustible: 'Diésel' },
      { modelo: 'Corolla Cross Híbrido', combustible: 'Híbrido' },
    ],
    Ford: [{ modelo: 'Ranger', combustible: 'Diésel' }],
    Chevrolet: [{ modelo: 'S10', combustible: 'Diésel' }],
    Kia: [{ modelo: 'Sportage', combustible: 'Nafta' }, { modelo: 'Sorento', combustible: 'Diésel' }],
    Hyundai: [{ modelo: 'Tucson', combustible: 'Nafta' }, { modelo: 'Santa Fe', combustible: 'Diésel' }],
  },
  Moto: {
    Honda: [{ modelo: 'CG 150', combustible: 'Nafta' }, { modelo: 'XR 190', combustible: 'Nafta' }],
    Yamaha: [{ modelo: 'YBR 125', combustible: 'Nafta' }, { modelo: 'FZ 150', combustible: 'Nafta' }],
    Kenton: [{ modelo: 'GTR 150', combustible: 'Nafta' }],
    Leopard: [{ modelo: 'Trail 150', combustible: 'Nafta' }],
  },
  Camión: {
    'Mercedes-Benz': [{ modelo: 'Atego', combustible: 'Diésel' }],
    Scania: [{ modelo: 'Serie P', combustible: 'Diésel' }],
    Volvo: [{ modelo: 'FH', combustible: 'Diésel' }],
  },
};

export const YEARS = Array.from({ length: 28 }, (_, i) => 2027 - i);

// Sugerencia de viscosidad según tipo, combustible y año
export function sugerirViscosidad(tipo: string, combustible: string, anio: number): string {
  if (tipo === 'Moto') return '10W-40';
  if (tipo === 'Camión') return '15W-40';
  if (combustible === 'Híbrido') return '0W-20';
  if (combustible === 'Diésel') {
    if (anio >= 2016) return '5W-30';
    if (anio >= 2008) return '5W-40';
    return '15W-40';
  }
  if (anio >= 2018) return '5W-30';
  if (anio >= 2008) return '5W-40';
  return '10W-40';
}

export const WHATSAPP = '595900000000'; // ← número de la tienda
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const gs = (n: number) => '₲ ' + n.toLocaleString('es-PY');

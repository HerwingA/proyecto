import { useState } from 'react';
import { waLink } from '../data/catalogo';
import { Reveal } from '../components/Reveal';
import { ShieldCheck, Truck, Headset, Tags } from 'lucide-react';

const BENEFITS = [
  { icon: ShieldCheck, t: '100% Originales', d: 'Productos certificados, comprados a distribuidores oficiales.' },
  { icon: Truck, t: 'Envíos Rápidos', d: 'Despacho ágil y seguimiento de tu pedido.' },
  { icon: Headset, t: 'Asesoramiento Gratis', d: 'Un técnico te ayuda a elegir el fluido compatible.' },
  { icon: Tags, t: 'Precio para Talleres', d: 'Descuentos por volumen y compras recurrentes.' },
];

export function Mayoristas() {
  const [form, setForm] = useState({ negocio: '', rubro: '', contacto: '', tel: '', ciudad: '', volumen: '', interes: '' });
  const [sent, setSent] = useState(false);

  const upd = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      'Hola, solicito la lista mayorista.\n' +
      Object.entries(form).map(([k, v]) => `${k.charAt(0).toUpperCase() + k.slice(1)}: ${v || '-'}`).join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
    setSent(true);
  };

  return (
    <div className="wrap pb-20 pt-24">
      <h1 className="text-3xl sm:text-4xl">Mayoristas y Talleres</h1>
      <p className="mt-2 max-w-2xl text-zinc-300">
        Precios especiales por volumen para lubricentros, talleres mecánicos, flotas y revendedores. Completá el
        formulario y te enviamos la lista de precios mayorista por WhatsApp.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={submit} className="glass grid gap-3 p-6 sm:grid-cols-2 shadow-glow">
            <input required className="field" placeholder="Nombre del taller o lubricentro" aria-label="Nombre del negocio" value={form.negocio} onChange={upd('negocio')} />
            <select required className="field" aria-label="Rubro" value={form.rubro} onChange={upd('rubro')}>
              <option value="">Rubro</option>
              {['Taller mecánico', 'Lubricentro', 'Flota', 'Revendedor'].map((r) => <option key={r}>{r}</option>)}
            </select>
            <input required className="field" placeholder="Tu nombre" aria-label="Tu nombre" value={form.contacto} onChange={upd('contacto')} />
            <input required type="tel" className="field" placeholder="Teléfono" aria-label="Teléfono" value={form.tel} onChange={upd('tel')} />
            <input required className="field" placeholder="Ciudad" aria-label="Ciudad" value={form.ciudad} onChange={upd('ciudad')} />
            <select required className="field" aria-label="Volumen mensual" value={form.volumen} onChange={upd('volumen')}>
              <option value="">Volumen mensual</option>
              {['Menos de 100 L', '100 a 500 L', 'Más de 500 L'].map((v) => <option key={v}>{v}</option>)}
            </select>
            <textarea rows={3} className="field sm:col-span-2" placeholder="Productos de interés" aria-label="Productos de interés" value={form.interes} onChange={upd('interes')} />
            <button className="btn sm:col-span-2">Solicitar lista de precios</button>
            {sent && (
              <p className="text-sm text-amber sm:col-span-2">
                Se abrió WhatsApp con tu solicitud lista para enviar. Si no se abrió, revisá que el navegador lo permita.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, t, d }) => (
              <article key={t} className="card p-6 transition hover:-translate-y-1 hover:border-amber">
                <Icon size={36} className="text-amber" strokeWidth={1.4} />
                <h3 className="mt-4 text-xl">{t}</h3>
                <p className="text-sm text-zinc-300">{d}</p>
              </article>
            ))}
          </div>
          <div className="card mt-4 border-amber/30 p-6 shadow-glow">
            <h3 className="text-xl text-amber">Escalas de descuento</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li>• Desde 100 L mensuales: descuento por volumen</li>
              <li>• Desde 500 L mensuales: precio de distribuidor</li>
              <li>• Flotas: cronograma de entregas y facturación mensual</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

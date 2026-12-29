import { useState } from 'react';
import { Link } from 'react-router-dom';
import { waLink } from '../data/catalogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);

  return (
    <footer className="carbon border-t border-white/10 bg-zinc-950 py-14">
      <div className="wrap grid gap-8 text-sm text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-3 text-lg text-white"><span className="text-amber">◆</span> LubriMax</h3>
          <p>[Tu dirección], Asunción, Paraguay</p>
          <p className="mt-2">Lun a Vie 08:00–18:00<br />Sáb 08:00–12:00</p>
        </div>
        <div>
          <h3 className="mb-3 text-lg text-white">Enlaces</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="transition hover:text-amber">Inicio</Link></li>
            <li><Link to="/tienda" className="transition hover:text-amber">Tienda</Link></li>
            <li><Link to="/mayoristas" className="transition hover:text-amber">Mayoristas y Talleres</Link></li>
            <li><Link to="/admin" className="transition hover:text-amber">Panel de administración</Link></li>
          </ul>
          <p className="mt-4">Instagram · Facebook · TikTok</p>
        </div>
        <div>
          <h3 className="mb-3 text-lg text-white">Métodos de pago</h3>
          <div className="flex flex-wrap gap-2">
            {['Visa', 'Mastercard', 'Transferencia', 'Efectivo', 'Billeteras'].map((m) => (
              <span key={m} className="chip !cursor-default">{m}</span>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setOk(true); setEmail(''); }}
        >
          <h3 className="mb-3 text-lg text-white">Recibí ofertas</h3>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field mb-2"
            placeholder="tu@correo.com"
            aria-label="Correo"
          />
          <button className="btn w-full">Suscribirme</button>
          {ok && <p className="mt-2 text-amber">¡Listo! Te avisamos de las ofertas.</p>}
        </form>
      </div>
      <p className="wrap mt-10 text-xs text-zinc-500">
        Las marcas mencionadas pertenecen a sus respectivos titulares. Productos y precios de ejemplo. © LubriMax
      </p>
      <a
        href={waLink('Hola, ¿qué aceite es compatible con mi vehículo?')}
        target="_blank"
        rel="noopener"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-ink shadow-xl transition hover:scale-110"
        aria-label="Consultar por WhatsApp"
      >
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 21l1.6-5A9 9 0 1 1 8 19.4z" />
          <path d="M8.5 8c0 4 3.5 7.5 7.5 7.5l1-2-3-1-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1-3z" />
        </svg>
      </a>
    </footer>
  );
}

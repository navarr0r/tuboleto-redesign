import { useState, useEffect } from 'react';

export default function BuscadorHero({
  destinos,
  destinoId,
  setDestinoId,
  fecha,
  setFecha,
  cantidad,
  setCantidad,
  paso,
  onBuscar,
  compacto = false,
}) {
  const hoy = new Date().toISOString().split('T')[0];
  const [mostrarGif, setMostrarGif] = useState(true);

  // Efecto: usa el GIF animado al inicio y luego pasa a una imagen estática para mantener dinamismo sin distraer.
  useEffect(() => {
    if (compacto) {
      setMostrarGif(false);
      return;
    }
    setMostrarGif(true);
    const timer = setTimeout(() => setMostrarGif(false), 4500);
    return () => clearTimeout(timer);
  }, [compacto]);

  return (
    <section className={`hero ${compacto ? 'hero-compact' : ''} ${mostrarGif ? 'hero-gif' : 'hero-foto'}`}>
      <div className="hero-media" aria-hidden="true">
        <img
          src={mostrarGif ? '/img/Machupichu.gif' : '/img/Machu2.png'}
          alt=""
          className="hero-media-img"
        />
      </div>
      <div className="hero-overlay">
        <div className="hero-content">
          {!compacto && (
            <div className="hero-brand">
              <img src="/img/tuboleta.png" alt="Tu Boleto - Ministerio de Cultura" className="hero-brand-logo" />
            </div>
          )}

          <div className="search-widget">
            <div className="input-group">
              <label htmlFor="destino-select">Destino cultural</label>
              <select
                id="destino-select"
                value={destinoId}
                disabled={paso > 1}
                onChange={(e) => {
                  setDestinoId(e.target.value);
                }}
              >
                {destinos.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nombre} ({d.region})
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="fecha-input">Fecha de visita</label>
              <input
                id="fecha-input"
                type="date"
                value={fecha}
                min={hoy}
                disabled={paso > 1}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label htmlFor="cantidad-select">Visitantes</label>
              <select
                id="cantidad-select"
                value={cantidad}
                disabled={paso > 1}
                onChange={(e) => setCantidad(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'persona' : 'personas'}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group input-group-action">
              <label className="label-hidden">Acción</label>
              <button type="button" className="btn-primary btn-search" onClick={onBuscar} disabled={paso > 1}>
                {compacto ? 'Actualizar' : 'Buscar disponibilidad'}
              </button>
            </div>
          </div>

          {!compacto && (
            <div className="hero-trust">
              <span className="hero-trust-item"><span className="trust-icon">✓</span> Compra oficial</span>
              <span className="hero-trust-item"><span className="trust-icon">✓</span> Boleto digital QR</span>
              <span className="hero-trust-item"><span className="trust-icon">✓</span> Pago seguro</span>
              <span className="hero-trust-item hero-trust-live"><span className="live-dot" aria-hidden="true"></span> Disponibilidad en línea</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

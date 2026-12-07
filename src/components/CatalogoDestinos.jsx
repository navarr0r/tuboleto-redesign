import { useState } from 'react';

export default function CatalogoDestinos({ destinos, seleccionarDestinoYReservar }) {
  const [filtroRegion, setFiltroRegion] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');

  const regiones = ['Todas', ...new Set(destinos.map((d) => d.region))];

  const destinosFiltrados = destinos.filter((d) => {
    const coincideRegion = filtroRegion === 'Todas' || d.region === filtroRegion;
    const q = busqueda.toLowerCase().trim();
    const coincideTexto =
      !q ||
      d.nombre.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.categoria.toLowerCase().includes(q);
    return coincideRegion && coincideTexto;
  });

  return (
    <section className="catalog-container" id="destinos">
      <div className="catalog-header">
        <div>
          <p className="section-kicker">Explora el patrimonio</p>
          <h2>Sitios arqueológicos y museos</h2>
          <p className="section-sub">Elige un destino oficial del Ministerio de Cultura y reserva tu entrada en minutos.</p>
        </div>

        <div className="catalog-filters">
          <label className="sr-only" htmlFor="buscar-destino">Buscar destino</label>
          <input
            id="buscar-destino"
            type="text"
            className="filter-input"
            placeholder="Buscar por nombre, región o categoría..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <label className="sr-only" htmlFor="filtro-region">Filtrar por región</label>
          <select
            id="filtro-region"
            className="filter-select"
            value={filtroRegion}
            onChange={(e) => setFiltroRegion(e.target.value)}
          >
            {regiones.map((reg) => (
              <option key={reg} value={reg}>
                {reg === 'Todas' ? 'Todas las regiones' : `Región: ${reg}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {destinosFiltrados.length === 0 ? (
        <div className="empty-state">
          <h3>No encontramos resultados</h3>
          <p>Prueba con otro nombre o limpia los filtros para ver todos los destinos.</p>
          <button className="btn-secondary" onClick={() => { setBusqueda(''); setFiltroRegion('Todas'); }}>Limpiar filtros</button>
        </div>
      ) : (
        <div className="destinations-grid">
          {destinosFiltrados.map((dest) => {
            const precioMinimo = Math.min(...dest.circuitos.map((c) => c.precioNacional));
            return (
              <article key={dest.id} className="dest-card">
                <div className="dest-img-wrapper">
                  <img src={dest.imagen} alt={dest.nombre} className="dest-img" loading="lazy" />
                  <span className="dest-badge">{dest.categoria}</span>
                </div>

                <div className="dest-body">
                  <div className="dest-region">
                    <span>📍 {dest.region}</span>
                    <span className="dest-dot">•</span>
                    <span>{dest.horarioAtencion}</span>
                  </div>
                  <h3>{dest.nombre}</h3>
                  <p className="dest-circuits-count">
                    {dest.circuitos.length}{' '}
                    {dest.circuitos.length === 1 ? 'ruta disponible' : 'circuitos disponibles'}
                  </p>

                  <div className="dest-footer">
                    <div>
                      <span className="from-label">Desde</span>
                      <strong className="from-price">S/ {precioMinimo}.00</strong>
                      <span className="from-note">tarifa nacional</span>
                    </div>
                    <button
                      type="button"
                      className="btn-card"
                      onClick={() => seleccionarDestinoYReservar(dest.id)}
                    >
                      Reservar
                      <span aria-hidden="true"> →</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

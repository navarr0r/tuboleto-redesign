import { useState } from 'react';

export default function ConsultarBoleto({ ultimaReserva, boletosGuardados = [] }) {
  const [codigo, setCodigo] = useState('');
  const [documento, setDocumento] = useState('');
  const [resultado, setResultado] = useState(null);
  const [buscado, setBuscado] = useState(false);

  const handleBuscar = (e) => {
    e.preventDefault();
    setBuscado(true);

    const qCodigo = codigo.trim().toUpperCase();
    const qDoc = documento.trim();

    const fuente = [
      ...(ultimaReserva ? [ultimaReserva] : []),
      ...boletosGuardados,
    ];

    const encontrado = fuente.find((b) => {
      const matchCodigo = qCodigo && b.codigo?.toUpperCase() === qCodigo;
      const matchDoc = qDoc && b.visitantes?.some((v) => String(v.documento).trim() === qDoc);
      return matchCodigo || matchDoc;
    });

    setResultado(encontrado || null);
  };

  return (
    <section className="page-container">
      <div className="section-card consulta-card">
        <div className="section-header">
          <p className="section-kicker">Mis boletos</p>
          <h3>Consulta tu boleto electrónico</h3>
          <p>
            Ingresa tu <strong>código de reserva</strong> o el <strong>DNI/documento</strong> del visitante para recuperar tu boleto.
          </p>
        </div>

        <form onSubmit={handleBuscar} className="consulta-form">
          <div className="input-group">
            <label htmlFor="codigo-reserva">Código de reserva</label>
            <input
              id="codigo-reserva"
              type="text"
              placeholder="Ej. MINCUL-2026-12345"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="doc-reserva">DNI / Documento</label>
            <input
              id="doc-reserva"
              type="text"
              placeholder="Ej. 74859612"
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
            />
          </div>
          <div className="input-group input-group-action">
            <label className="label-hidden">Buscar</label>
            <button type="submit" className="btn-primary btn-search">Buscar boleto</button>
          </div>
        </form>

        {buscado && resultado && (
          <div className="ticket-result">
            <div className="ticket-header">
              <span className="status-pill-ok">Boleto válido</span>
              <strong>{resultado.codigo}</strong>
            </div>
            <div className="ticket-grid ticket-grid-compact">
              <div className="ticket-field"><span className="ticket-label">Destino</span><strong>{resultado.destino}</strong></div>
              <div className="ticket-field"><span className="ticket-label">Circuito</span><strong>{resultado.circuito}</strong></div>
              <div className="ticket-field"><span className="ticket-label">Fecha</span><strong>{resultado.fecha}</strong></div>
              <div className="ticket-field"><span className="ticket-label">Horario</span><strong>{resultado.horario}</strong></div>
            </div>
            <div className="ticket-visitors">
              <span className="ticket-label">Titulares</span>
              <ul className="confirm-list">
                {resultado.visitantes.map((v, i) => (
                  <li key={i}><span>{v.nombre}</span><span className="ticket-doc">{v.documento}</span></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {buscado && !resultado && (
          <div className="error-box">
            <strong>No encontramos un boleto con esos datos.</strong>
            <p>Verifica el código o el documento. Si acabas de comprar, usa el código que aparece en la confirmación.</p>
          </div>
        )}

        {!buscado && boletosGuardados.length > 0 && (
          <div className="recent-tickets">
            <h4>Boletos guardados en este dispositivo</h4>
            <div className="recent-list">
              {boletosGuardados.map((b) => (
                <button key={b.codigo} type="button" className="recent-item" onClick={() => { setCodigo(b.codigo); setResultado(b); setBuscado(true); }}>
                  <div>
                    <strong>{b.destino}</strong>
                    <span>{b.fecha} · {b.horario}</span>
                  </div>
                  <span className="recent-code">{b.codigo}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function PasoConfirmacion({
  reserva,
  destinoActual,
  circuitoSeleccionado,
  fecha,
  horarioSeleccionado,
  resumenPrecios,
  visitantes,
  reiniciarReserva,
  onVerBoletos,
}) {
  const codigo = reserva?.codigo || 'MINCUL-2026-00000';

  const handleImprimir = () => {
    window.print();
  };

  return (
    <div className="section-card confirm-card">
      <div className="confirm-success">
        <div className="confirm-check" aria-hidden="true">✓</div>
        <p className="section-kicker">Compra completada</p>
        <h3 className="confirm-title">¡Tu reserva fue confirmada!</h3>
        <p className="confirm-intro">
          Tu boleto digital fue generado. Presenta el código QR o el código de reserva junto con tu documento físico en el control de ingreso.
        </p>
      </div>

      <div className="ticket-card" id="ticket-print">
        <div className="ticket-top">
          <div>
            <span className="ticket-label">Código de reserva</span>
            <div className="ticket-code">{codigo}</div>
          </div>
          <div className="ticket-qr" aria-label="Código QR de referencia">
            <div className="qr-mock">
              <span /><span /><span /><span />
              <span /><span /><span /><span />
              <span /><span /><span /><span />
              <span /><span /><span /><span />
            </div>
            <small>QR de ingreso</small>
          </div>
        </div>

        <div className="ticket-grid">
          <div className="ticket-field">
            <span className="ticket-label">Destino</span>
            <strong>{destinoActual.nombre}</strong>
          </div>
          <div className="ticket-field">
            <span className="ticket-label">Circuito</span>
            <strong>{circuitoSeleccionado.nombre}</strong>
          </div>
          <div className="ticket-field">
            <span className="ticket-label">Fecha</span>
            <strong>{fecha}</strong>
          </div>
          <div className="ticket-field">
            <span className="ticket-label">Horario</span>
            <strong>{horarioSeleccionado}</strong>
          </div>
          <div className="ticket-field">
            <span className="ticket-label">Total pagado</span>
            <strong>S/ {resumenPrecios.total}.00</strong>
          </div>
          <div className="ticket-field">
            <span className="ticket-label">Estado</span>
            <strong className="status-ok">Confirmado</strong>
          </div>
        </div>

        <div className="ticket-visitors">
          <span className="ticket-label">Visitantes registrados</span>
          <ul className="confirm-list">
            {visitantes.map((v, i) => (
              <li key={i}>
                <span>{v.nombre || `Visitante ${i + 1}`}</span>
                <span className="ticket-doc">{v.documento} · {v.nacionalidad === 'PE' ? 'Perú/CAN' : 'Extranjero'}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="confirm-actions">
        <button className="btn-secondary" onClick={handleImprimir}>Imprimir / Guardar PDF</button>
        <button className="btn-secondary" onClick={onVerBoletos}>Ver mis boletos</button>
        <button className="btn-primary" onClick={reiniciarReserva}>Nueva reserva</button>
      </div>

      <p className="confirm-note">
        También puedes recuperar este boleto en <strong>Mis boletos</strong> con tu código o DNI.
      </p>
    </div>
  );
}

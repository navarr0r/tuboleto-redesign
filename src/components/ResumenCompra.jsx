export default function ResumenCompra({
  destinoActual,
  circuitoSeleccionado,
  fecha,
  horarioSeleccionado,
  resumenPrecios,
  paso,
  setPaso,
  todosVisitantesValidos,
  mostrarToast,
  procesandoPago,
  confirmarPago,
  reservaExpirada,
  onContinuarCompra,
  usuarioActual,
}) {
  const bloqueado = reservaExpirada && paso < 4;

  return (
    <aside className="summary-card">
      <h4 className="summary-title">Resumen de compra</h4>

      <div className="summary-row">
        <span>Destino</span>
        <strong>{destinoActual.nombre}</strong>
      </div>
      <div className="summary-row">
        <span>Circuito</span>
        <strong className="summary-circuit-name">{circuitoSeleccionado.nombre}</strong>
      </div>
      <div className="summary-row">
        <span>Fecha</span>
        <strong>{fecha}</strong>
      </div>
      <div className="summary-row">
        <span>Horario</span>
        <strong className={horarioSeleccionado ? '' : 'muted'}>{horarioSeleccionado || 'Por seleccionar'}</strong>
      </div>

      <hr className="summary-divider" />

      {resumenPrecios.nacionales > 0 && (
        <div className="summary-row">
          <span>{resumenPrecios.nacionales} x Tarifa Perú/CAN</span>
          <span>S/ {resumenPrecios.subtotalNac}.00</span>
        </div>
      )}

      {resumenPrecios.extranjeros > 0 && (
        <div className="summary-row">
          <span>{resumenPrecios.extranjeros} x Tarifa extranjero</span>
          <span>S/ {resumenPrecios.subtotalExt}.00</span>
        </div>
      )}

      <div className="summary-total">
        <span>Total a pagar</span>
        <span>S/ {resumenPrecios.total}.00</span>
      </div>

      {bloqueado && (
        <div className="summary-warning">La reserva expiró. Renueva para continuar.</div>
      )}

      {paso === 1 && (
        <>
          <button
            className="btn-primary btn-full"
            disabled={!horarioSeleccionado || bloqueado}
            onClick={onContinuarCompra}
          >
            {horarioSeleccionado ? 'Continuar con la compra' : 'Selecciona un horario'}
          </button>
          {!usuarioActual && horarioSeleccionado && (
            <p className="summary-auth-note">Al continuar se te pedirá iniciar sesión o registrarte.</p>
          )}
        </>
      )}

      {paso === 2 && (
        <button
          className="btn-primary btn-full"
          disabled={!todosVisitantesValidos || bloqueado}
          onClick={() => {
            setPaso(3);
            mostrarToast('Datos validados. Elige tu método de pago.');
          }}
        >
          {todosVisitantesValidos ? 'Continuar al pago' : 'Completa datos válidos'}
        </button>
      )}

      {paso === 3 && (
        <button
          className="btn-primary btn-full"
          disabled={procesandoPago || bloqueado}
          onClick={confirmarPago}
        >
          {procesandoPago ? 'Procesando pago...' : `Confirmar y pagar S/ ${resumenPrecios.total}.00`}
        </button>
      )}

      {paso === 4 && (
        <div className="summary-success">
          <strong>Pago confirmado</strong>
          <span>Tu boleto fue generado correctamente.</span>
        </div>
      )}

      <div className="summary-help">
        <p><strong>¿Necesitas ayuda?</strong></p>
        <p>Escríbenos a <a href="mailto:tuboleto@cultura.gob.pe">tuboleto@cultura.gob.pe</a></p>
      </div>
    </aside>
  );
}

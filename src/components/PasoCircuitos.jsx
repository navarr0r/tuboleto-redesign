export default function PasoCircuitos({
  destinoActual,
  circuitoSeleccionado,
  setCircuitoSeleccionado,
  fecha,
  cantidad,
  horarioSeleccionado,
  setHorarioSeleccionado,
  mostrarToast,
}) {
  return (
    <div className="section-card">
      <div className="section-header">
        <p className="section-kicker">Paso 1</p>
        <h3>Elige tu circuito en {destinoActual.nombre}</h3>
        <p>Compara duración, dificultad y puntos incluidos antes de seleccionar tu horario.</p>
      </div>

      <div className="circuit-list">
        {destinoActual.circuitos.map((circ) => {
          const isSelected = circuitoSeleccionado.id === circ.id;
          return (
            <button
              type="button"
              key={circ.id}
              className={`circuit-card ${isSelected ? 'selected' : ''}`}
              onClick={() => {
                setCircuitoSeleccionado(circ);
                setHorarioSeleccionado('');
                mostrarToast(`Circuito seleccionado: ${circ.nombre}`);
              }}
              aria-pressed={isSelected}
            >
              <div className="circuit-top">
                <div className="circuit-main">
                  <div className="circuit-title-row">
                    <span className="circuit-radio" aria-hidden="true">{isSelected ? '●' : '○'}</span>
                    <div className="circuit-title">{circ.nombre}</div>
                  </div>
                  <p className="circuit-desc">{circ.descripcion}</p>
                </div>
                <div className="price-box">
                  <span className="amount">S/ {circ.precioNacional}.00</span>
                  <span className="sub">Tarifa Perú / CAN</span>
                  <span className="sub">Extranjero: S/ {circ.precioExtranjero}.00</span>
                </div>
              </div>

              <div className="tag-row">
                <span className="tag highlight">⏱ {circ.duracion}</span>
                <span className="tag">Dificultad: {circ.dificultad}</span>
                {circ.puntosClave.map((punto, idx) => (
                  <span key={idx} className="tag tag-soft">
                    {punto}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <div className="slots-section">
        <div className="slots-header">
          <div>
            <h4 className="slots-title">Horarios disponibles</h4>
            <p className="slots-subtitle">
              Fecha: <strong>{fecha}</strong> · {cantidad} {cantidad === 1 ? 'visitante' : 'visitantes'} · Tolerancia máxima de 30 minutos.
            </p>
          </div>
          {horarioSeleccionado && <span className="selected-pill">Turno: {horarioSeleccionado}</span>}
        </div>

        <div className="slots-grid">
          {destinoActual.horarios.map((slot) => {
            const agotado = slot.cupos < cantidad;
            const pocasCupos = !agotado && slot.cupos <= 10;
            return (
              <button
                key={slot.hora}
                type="button"
                disabled={agotado}
                className={`slot-btn ${horarioSeleccionado === slot.hora ? 'selected' : ''} ${agotado ? 'soldout' : ''}`}
                onClick={() => {
                  setHorarioSeleccionado(slot.hora);
                  mostrarToast(`Turno elegido: ${slot.hora}`);
                }}
                aria-pressed={horarioSeleccionado === slot.hora}
              >
                <span className="slot-time">{slot.hora}</span>
                <span className={`slot-cupos ${pocasCupos ? 'low' : ''}`}>
                  {agotado ? 'Agotado' : pocasCupos ? `¡Últimos ${slot.cupos} cupos!` : `${slot.cupos} cupos`}
                </span>
              </button>
            );
          })}
        </div>
        <p className="slots-note">* La disponibilidad mostrada es referencial para el prototipo.</p>
      </div>
    </div>
  );
}

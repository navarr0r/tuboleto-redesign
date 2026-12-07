export default function PasoVisitantes({
  cantidad,
  visitantes,
  actualizarVisitante,
  validarDocumento,
  circuitoSeleccionado,
  setPaso,
}) {
  return (
    <div className="section-card">
      <div className="section-header">
        <p className="section-kicker">Paso 2</p>
        <h3>Datos de los visitantes</h3>
        <p>Registra la información tal como aparece en el documento. La tarifa se calcula automáticamente.</p>
      </div>

      <div className="info-banner">
        <span className="info-banner-icon" aria-hidden="true">i</span>
        <p><strong>Importante:</strong> el boleto es personal e intransferible. Lleva tu documento físico el día de la visita.</p>
      </div>

      {visitantes.map((v, idx) => {
        const validacion = validarDocumento(v);
        const nombreValido = v.nombre.trim().length >= 3;
        const mostrarErrorDoc = v.documento.trim().length > 0 && !validacion.valido;
        return (
          <div key={idx} className="visitor-box">
            <div className="visitor-header">
              <div>
                <strong>Visitante {idx + 1}</strong>
                <span className="visitor-sub">Titular del boleto</span>
              </div>
              <span className={`valid-badge ${v.nacionalidad === 'PE' ? 'badge-local' : 'badge-foreign'}`}>
                {v.nacionalidad === 'PE'
                  ? `Perú / CAN: S/ ${circuitoSeleccionado.precioNacional}.00`
                  : `Extranjero: S/ ${circuitoSeleccionado.precioExtranjero}.00`}
              </span>
            </div>

            <div className="form-row">
              <div className="input-group">
                <label htmlFor={`nombre-${idx}`}>Nombres y apellidos completos</label>
                <input
                  id={`nombre-${idx}`}
                  type="text"
                  placeholder="Ej. Piero Navarro Roque"
                  value={v.nombre}
                  onChange={(e) => actualizarVisitante(idx, 'nombre', e.target.value)}
                  autoComplete="name"
                />
                {v.nombre.trim().length > 0 && !nombreValido && (
                  <div className="error-text">Ingresa el nombre completo (mínimo 3 caracteres).</div>
                )}
              </div>

              <div className="input-group">
                <label htmlFor={`nac-${idx}`}>
                  Nacionalidad / condición
                  <span
                    className="tooltip-badge"
                    title="Tarifa promocional para ciudadanos de Perú y Comunidad Andina (Bolivia, Colombia, Ecuador) con documento válido."
                  >
                    ?
                  </span>
                </label>
                <select
                  id={`nac-${idx}`}
                  value={v.nacionalidad}
                  onChange={(e) => actualizarVisitante(idx, 'nacionalidad', e.target.value)}
                >
                  <option value="PE">Perú / Comunidad Andina (CAN)</option>
                  <option value="EXT">Extranjero (tarifa general)</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor={`doc-${idx}`}>
                {v.nacionalidad === 'PE' ? 'Número de DNI (8 dígitos)' : 'Pasaporte / Carné de extranjería'}
              </label>
              <input
                id={`doc-${idx}`}
                type="text"
                inputMode={v.nacionalidad === 'PE' ? 'numeric' : 'text'}
                maxLength={v.nacionalidad === 'PE' ? 8 : 15}
                placeholder={v.nacionalidad === 'PE' ? 'Ej. 74859612' : 'Ej. A1234567'}
                value={v.documento}
                onChange={(e) => {
                  const val = v.nacionalidad === 'PE' ? e.target.value.replace(/\D/g, '') : e.target.value;
                  actualizarVisitante(idx, 'documento', val);
                }}
              />
              {mostrarErrorDoc && <div className="error-text">{validacion.error}</div>}
              {validacion.valido && v.documento.trim() && <div className="success-text">Documento válido.</div>}
            </div>
          </div>
        );
      })}

      <div className="section-actions">
        <button className="btn-secondary" onClick={() => setPaso(1)}>
          ← Volver a circuitos
        </button>
      </div>
    </div>
  );
}

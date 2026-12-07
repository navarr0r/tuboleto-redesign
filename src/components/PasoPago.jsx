const METODOS = [
  {
    id: 'yape-plin',
    titulo: 'Yape / Plin',
    desc: 'Pago instantáneo con billetera digital. Sin comisiones.',
    badge: 'Recomendado',
  },
  {
    id: 'tarjeta',
    titulo: 'Tarjeta de débito o crédito',
    desc: 'Visa / Mastercard con validación segura.',
    badge: '3D Secure',
  },
  {
    id: 'pagalo',
    titulo: 'Págalo.pe (Banco de la Nación)',
    desc: 'Genera un código para pagar en agencia, agentes o app.',
    badge: 'Código CIP',
  },
];

export default function PasoPago({ metodoPago, setMetodoPago, setPaso, resumenPrecios }) {
  return (
    <div className="section-card">
      <div className="section-header">
        <p className="section-kicker">Paso 3</p>
        <h3>Elige tu método de pago</h3>
        <p>Transacción segura. Al confirmar, se emitirá tu boleto digital con código QR.</p>
      </div>

      <div className="payment-list">
        {METODOS.map((m) => {
          const selected = metodoPago === m.id;
          return (
            <button
              type="button"
              key={m.id}
              className={`payment-card ${selected ? 'selected' : ''}`}
              onClick={() => setMetodoPago(m.id)}
              aria-pressed={selected}
            >
              <div className="payment-radio" aria-hidden="true">{selected ? '●' : '○'}</div>
              <div className="payment-main">
                <div className="payment-title-row">
                  <span className="circuit-title">{m.titulo}</span>
                  <span className="payment-badge">{m.badge}</span>
                </div>
                <p className="payment-desc">{m.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="payment-security">
        <div className="payment-security-icon" aria-hidden="true">🔒</div>
        <div>
          <strong>Pago protegido</strong>
          <p>Tus datos se usan solo para emitir el boleto. Monto a pagar: <strong>S/ {resumenPrecios.total}.00</strong></p>
        </div>
      </div>

      <div className="section-actions">
        <button className="btn-secondary" onClick={() => setPaso(2)}>
          ← Editar visitantes
        </button>
      </div>
    </div>
  );
}

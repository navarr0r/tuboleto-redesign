const PASOS = [
  { num: 1, label: 'Circuito y horario' },
  { num: 2, label: 'Visitantes' },
  { num: 3, label: 'Pago' },
  { num: 4, label: 'Confirmación' },
];

export default function Stepper({ paso }) {
  return (
    <div className="stepper-container" aria-label="Progreso de compra">
      <div className="stepper">
        {PASOS.map((item, index) => (
          <div
            key={item.num}
            className={`step-item ${paso === item.num ? 'active' : ''} ${paso > item.num ? 'completed' : ''}`}
            aria-current={paso === item.num ? 'step' : undefined}
          >
            <div className="step-circle">{paso > item.num ? '✓' : item.num}</div>
            <span className="step-label">{item.label}</span>
            {index < PASOS.length - 1 && <div className="step-line" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

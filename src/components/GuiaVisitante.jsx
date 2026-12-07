import { useState } from 'react';
import { FAQ_DATA } from '../data/destinos';

export default function GuiaVisitante() {
  const [abierto, setAbierto] = useState(0);

  return (
    <section className="page-container">
      <div className="section-card consulta-card">
        <div className="section-header">
          <p className="section-kicker">Ayuda</p>
          <h3>Guía del visitante y preguntas frecuentes</h3>
          <p>Información oficial sobre tarifas, ingreso, documentos y recomendaciones para tu visita.</p>
        </div>

        <div className="guide-grid">
          <div className="guide-tip">
            <strong>Antes de tu visita</strong>
            <p>Revisa tu horario, llega con 30 minutos de anticipación y lleva tu documento físico.</p>
          </div>
          <div className="guide-tip">
            <strong>Boleto digital</strong>
            <p>Puedes mostrar tu boleto desde el celular. Asegúrate de tener el código de reserva.</p>
          </div>
          <div className="guide-tip">
            <strong>Tarifas</strong>
            <p>La tarifa Perú/CAN aplica con DNI o documento vigente de país miembro de la Comunidad Andina.</p>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_DATA.map((item, index) => {
            const isOpen = abierto === index;
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setAbierto(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.pregunta}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="faq-answer">{item.respuesta}</p>}
              </div>
            );
          })}
        </div>

        <div className="help-contact">
          <h4>¿Aún necesitas ayuda?</h4>
          <p>Canales oficiales del Ministerio de Cultura:</p>
          <div className="help-contact-links">
            <a href="mailto:tuboleto@cultura.gob.pe" className="help-chip">tuboleto@cultura.gob.pe</a>
            <a href="tel:+5116189393" className="help-chip">(01) 618 9393</a>
            <a href="https://www.gob.pe/cultura" target="_blank" rel="noreferrer" className="help-chip">gob.pe/cultura</a>
          </div>
        </div>
      </div>
    </section>
  );
}

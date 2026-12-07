export default function Footer({ setVistaActiva }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/img/mincul-logo.png" alt="Ministerio de Cultura" className="footer-logo" />
          <div className="footer-brand-text">
            <strong>Tu Boleto</strong>
            <span>Plataforma oficial del Ministerio de Cultura del Perú</span>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <h4>Plataforma</h4>
            <button type="button" className="footer-link" onClick={() => setVistaActiva('catalogo')}>Inicio</button>
            <button type="button" className="footer-link" onClick={() => setVistaActiva('reserva')}>Comprar entradas</button>
            <button type="button" className="footer-link" onClick={() => setVistaActiva('mis-boletos')}>Mis boletos</button>
            <button type="button" className="footer-link" onClick={() => setVistaActiva('ayuda')}>Ayuda / Preguntas frecuentes</button>
          </div>

          <div className="footer-col">
            <h4>Contacto</h4>
            <a className="footer-link" href="https://www.gob.pe/cultura" target="_blank" rel="noreferrer">www.gob.pe/cultura</a>
            <a className="footer-link" href="tel:+5116189393">Central: (01) 618 9393</a>
            <a className="footer-link" href="mailto:tuboleto@cultura.gob.pe">tuboleto@cultura.gob.pe</a>
            <span className="footer-text">Av. Javier Prado Este 2465, San Borja, Lima - Perú</span>
          </div>

          <div className="footer-col">
            <h4>Síguenos</h4>
            <p className="footer-text">Entérate de novedades y comunicados oficiales.</p>
            <div className="footer-socials">
              <a className="social-btn" href="https://www.facebook.com/MinisterioCulturaPeru" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z"/></svg>
              </a>
              <a className="social-btn" href="https://www.instagram.com/minculturape/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>
              </a>
              <a className="social-btn" href="https://x.com/MinCulturaPe" target="_blank" rel="noreferrer" aria-label="X" title="X (Twitter)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a className="social-btn" href="https://www.youtube.com/@MinisterioCulturaPeru" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} Ministerio de Cultura del Perú. Plataforma Tu Boleto.</span>
        <span>Compra oficial · Boleto digital · Soporte institucional</span>
      </div>
    </footer>
  );
}

export default function Header({
  vistaActiva,
  setVistaActiva,
  idioma,
  setIdioma,
  paso,
  segundosRestantes,
  formatearTiempo,
  menuMovilAbierto,
  setMenuMovilAbierto,
  usuarioActual,
  onAbrirAuth,
  onLogout,
}) {
  const navItems = [
    { id: 'catalogo', label: idioma === 'ES' ? 'Inicio' : 'Home' },
    { id: 'reserva', label: idioma === 'ES' ? 'Comprar entradas' : 'Buy tickets' },
    { id: 'mis-boletos', label: idioma === 'ES' ? 'Mis boletos' : 'My tickets' },
    { id: 'ayuda', label: idioma === 'ES' ? 'Ayuda' : 'Help' },
  ];

  const timerUrgente = segundosRestantes <= 120;
  const nombreCorto = usuarioActual?.nombre?.split(' ')[0] || '';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="brand" onClick={() => setVistaActiva('catalogo')} aria-label="Ir al inicio">
          <img src="/img/mincul-logo.png" alt="Ministerio de Cultura" className="brand-logo brand-logo-mincul" />
          <span className="brand-divider" aria-hidden="true"></span>
          <img src="/img/tuboleta.png" alt="Tu Boleto" className="brand-logo brand-logo-tuboleta" />
        </button>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Abrir menú"
          aria-expanded={menuMovilAbierto}
          onClick={() => setMenuMovilAbierto((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuMovilAbierto ? 'open' : ''}`} aria-label="Navegación principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${vistaActiva === item.id ? 'active' : ''}`}
              onClick={() => {
                setVistaActiva(item.id);
                setMenuMovilAbierto(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          {vistaActiva === 'reserva' && paso < 4 && (
            <div className={`timer-pill ${timerUrgente ? 'urgent' : ''}`} title="Tus cupos están reservados temporalmente">
              <span className="timer-dot" aria-hidden="true" />
              {formatearTiempo(segundosRestantes)}
            </div>
          )}

          {usuarioActual ? (
            <div className="user-menu">
              <span className="user-greeting" title={usuarioActual.email}>
                <span className="user-avatar" aria-hidden="true">{nombreCorto.charAt(0).toUpperCase()}</span>
                <span className="user-name">Hola, {nombreCorto}</span>
              </span>
              <button type="button" className="lang-btn" onClick={onLogout}>Salir</button>
            </div>
          ) : (
            <div className="auth-actions">
              <button type="button" className="lang-btn" onClick={() => onAbrirAuth('login')}>Iniciar sesión</button>
              <button type="button" className="btn-primary btn-small" onClick={() => onAbrirAuth('registro')}>Registrarse</button>
            </div>
          )}

          <button
            type="button"
            className="lang-btn lang-btn-compact"
            onClick={() => setIdioma(idioma === 'ES' ? 'EN' : 'ES')}
            aria-label="Cambiar idioma"
          >
            {idioma}
          </button>
        </div>
      </div>
    </header>
  );
}

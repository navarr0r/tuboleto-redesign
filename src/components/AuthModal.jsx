import { useState, useEffect } from 'react';

export default function AuthModal({
  abierto,
  modoInicial = 'login',
  onClose,
  onLogin,
  onRegister,
  mensaje,
}) {
  const [modo, setModo] = useState(modoInicial);
  const [form, setForm] = useState({ nombre: '', dni: '', email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (abierto) {
      setModo(modoInicial);
      setError('');
      setForm({ nombre: '', dni: '', email: '', password: '' });
    }
  }, [abierto, modoInicial]);

  if (!abierto) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');

    if (modo === 'registro') {
      if (form.nombre.trim().length < 3) return setError('Ingresa tu nombre completo.');
      if (!/^\d{8}$/.test(form.dni.trim())) return setError('El DNI debe tener 8 dígitos.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Ingresa un correo válido.');
      if (form.password.trim().length < 4) return setError('La contraseña debe tener al menos 4 caracteres.');
      const res = onRegister({
        nombre: form.nombre.trim(),
        dni: form.dni.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password.trim(),
      });
      if (!res.ok) return setError(res.error);
      return;
    }

    // login
    if (!form.email.trim() || !form.password.trim()) return setError('Ingresa tu correo/DNI y contraseña.');
    const res = onLogin({ identificador: form.email.trim().toLowerCase(), password: form.password.trim() });
    if (!res.ok) return setError(res.error);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={modo === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}>
      <div className="modal-card auth-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        <div className="auth-brand">
          <img src="/img/tuboleta.png" alt="Tu Boleto" className="auth-brand-logo" />
        </div>
        <p className="section-kicker">{modo === 'login' ? 'Tu cuenta' : 'Registro'}</p>
        <h3>{modo === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}</h3>
        <p className="auth-sub">
          {modo === 'login'
            ? 'Accede para comprar y consultar tus boletos de forma segura.'
            : 'Regístrate para comprar tus entradas y guardar tus boletos.'}
        </p>

        {mensaje && <div className="auth-message">{mensaje}</div>}
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={submit} className="auth-form">
          {modo === 'registro' && (
            <>
              <div className="input-group">
                <label htmlFor="auth-nombre">Nombre completo</label>
                <input id="auth-nombre" name="nombre" type="text" value={form.nombre} onChange={handleChange} placeholder="Ej. Piero Navarro" />
              </div>
              <div className="input-group">
                <label htmlFor="auth-dni">DNI</label>
                <input id="auth-dni" name="dni" type="text" inputMode="numeric" maxLength={8} value={form.dni} onChange={handleChange} placeholder="8 dígitos" />
              </div>
            </>
          )}

          <div className="input-group">
            <label htmlFor="auth-email">{modo === 'login' ? 'Correo o DNI' : 'Correo electrónico'}</label>
            <input
              id="auth-email"
              name="email"
              type={modo === 'login' ? 'text' : 'email'}
              value={form.email}
              onChange={handleChange}
              placeholder={modo === 'login' ? 'correo@ejemplo.com o DNI' : 'correo@ejemplo.com'}
            />
          </div>

          <div className="input-group">
            <label htmlFor="auth-password">Contraseña</label>
            <input id="auth-password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Tu contraseña" />
          </div>

          <button type="submit" className="btn-primary btn-full">
            {modo === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
          </button>
        </form>

        <div className="auth-switch">
          {modo === 'login' ? (
            <p>¿No tienes cuenta? <button type="button" className="link-btn" onClick={() => { setModo('registro'); setError(''); }}>Regístrate</button></p>
          ) : (
            <p>¿Ya tienes cuenta? <button type="button" className="link-btn" onClick={() => { setModo('login'); setError(''); }}>Inicia sesión</button></p>
          )}
        </div>
      </div>
    </div>
  );
}

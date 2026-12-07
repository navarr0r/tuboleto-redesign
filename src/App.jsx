import { useState, useEffect, useMemo, useRef } from 'react';
import './App.css';
import { DESTINOS_DATA } from './data/destinos';
import Header from './components/Header';
import Footer from './components/Footer';
import CatalogoDestinos from './components/CatalogoDestinos';
import BuscadorHero from './components/BuscadorHero';
import Stepper from './components/Stepper';
import PasoCircuitos from './components/PasoCircuitos';
import PasoVisitantes from './components/PasoVisitantes';
import PasoPago from './components/PasoPago';
import PasoConfirmacion from './components/PasoConfirmacion';
import ResumenCompra from './components/ResumenCompra';
import ConsultarBoleto from './components/ConsultarBoleto';
import GuiaVisitante from './components/GuiaVisitante';
import AuthModal from './components/AuthModal';

const STORAGE_KEY = 'tuboleto_reservas';
const USERS_KEY = 'tuboleto_users';
const SESSION_KEY = 'tuboleto_session';

function generarCodigoReserva() {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `MINCUL-${year}-${rand}`;
}

function cargarReservasGuardadas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function cargarUsuarios() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function cargarSesion() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [vistaActiva, setVistaActiva] = useState('catalogo');
  const [idioma, setIdioma] = useState('ES');
  const [paso, setPaso] = useState(1);
  const [destinoId, setDestinoId] = useState('machu-picchu');
  const [fecha, setFecha] = useState(() => {
    const manana = new Date();
    manana.setDate(manana.getDate() + 3);
    return manana.toISOString().split('T')[0];
  });
  const [cantidad, setCantidad] = useState(2);

  const destinoActual = useMemo(
    () => DESTINOS_DATA.find((d) => d.id === destinoId) || DESTINOS_DATA[0],
    [destinoId]
  );

  const [circuitoSeleccionado, setCircuitoSeleccionado] = useState(destinoActual.circuitos[0]);
  const [horarioSeleccionado, setHorarioSeleccionado] = useState('');
  const [visitantes, setVisitantes] = useState([]);
  const [segundosRestantes, setSegundosRestantes] = useState(900);
  const [reservaExpirada, setReservaExpirada] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [metodoPago, setMetodoPago] = useState('yape-plin');
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [ultimaReserva, setUltimaReserva] = useState(null);
  const [boletosGuardados, setBoletosGuardados] = useState(() => cargarReservasGuardadas());
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [usuarios, setUsuarios] = useState(() => cargarUsuarios());
  const [usuarioActual, setUsuarioActual] = useState(() => cargarSesion());
  const [authAbierto, setAuthAbierto] = useState(false);
  const [authModo, setAuthModo] = useState('login');
  const [authMensaje, setAuthMensaje] = useState('');
  const accionPendienteRef = useRef(null);

  const mostrarToast = (mensaje) => {
    setToastMsg(mensaje);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const seleccionarDestinoYReservar = (id) => {
    setDestinoId(id);
    setPaso(1);
    setHorarioSeleccionado('');
    setReservaExpirada(false);
    setSegundosRestantes(900);
    setVistaActiva('reserva');
  };

  const abrirAuth = (modo = 'login', mensaje = '', accion = null) => {
    setAuthModo(modo);
    setAuthMensaje(mensaje);
    accionPendienteRef.current = accion;
    setAuthAbierto(true);
  };

  const cerrarAuth = () => {
    setAuthAbierto(false);
    setAuthMensaje('');
    accionPendienteRef.current = null;
  };

  const ejecutarAccionPendiente = () => {
    const fn = accionPendienteRef.current;
    accionPendienteRef.current = null;
    if (typeof fn === 'function') setTimeout(fn, 0);
  };

  const handleRegister = (datos) => {
    const existe = usuarios.some((u) => u.email === datos.email || u.dni === datos.dni);
    if (existe) return { ok: false, error: 'Ya existe una cuenta con ese correo o DNI.' };
    const nuevo = { id: Date.now(), ...datos };
    setUsuarios((prev) => [...prev, nuevo]);
    const sesion = { id: nuevo.id, nombre: nuevo.nombre, email: nuevo.email, dni: nuevo.dni };
    setUsuarioActual(sesion);
    setAuthAbierto(false);
    mostrarToast('Cuenta creada. Sesión iniciada.');
    ejecutarAccionPendiente();
    return { ok: true };
  };

  const handleLogin = ({ identificador, password }) => {
    const user = usuarios.find(
      (u) => (u.email === identificador || u.dni === identificador) && u.password === password
    );
    if (!user) return { ok: false, error: 'Credenciales incorrectas. Verifica tu correo/DNI y contraseña.' };
    const sesion = { id: user.id, nombre: user.nombre, email: user.email, dni: user.dni };
    setUsuarioActual(sesion);
    setAuthAbierto(false);
    mostrarToast(`Bienvenido, ${user.nombre.split(' ')[0]}.`);
    ejecutarAccionPendiente();
    return { ok: true };
  };

  const handleLogout = () => {
    setUsuarioActual(null);
    mostrarToast('Sesión cerrada.');
  };

  const solicitarCompra = () => {
    // Permite navegar y elegir; pide login al momento de comprar.
    if (!usuarioActual) {
      abrirAuth('login', 'Inicia sesión o regístrate para continuar con tu compra.', () => {
        setPaso(2);
        mostrarToast('Completa los datos de los visitantes.');
      });
      return;
    }
    setPaso(2);
    mostrarToast('Completa los datos de los visitantes.');
  };

  // Efecto: al cambiar de destino, reiniciamos circuito/horario para evitar combinaciones inválidas.
  useEffect(() => {
    setCircuitoSeleccionado(destinoActual.circuitos[0]);
    setHorarioSeleccionado('');
  }, [destinoActual]);

  // Efecto: mantiene el arreglo de visitantes sincronizado con la cantidad seleccionada.
  useEffect(() => {
    setVisitantes((prev) => {
      const nuevos = [];
      for (let i = 0; i < cantidad; i++) {
        nuevos.push(
          prev[i] || {
            nombre: '',
            nacionalidad: 'PE',
            documento: '',
          }
        );
      }
      return nuevos;
    });
  }, [cantidad]);

  // Efecto: temporizador de reserva. Se pausa al confirmar o si la reserva ya expiró.
  useEffect(() => {
    if (vistaActiva !== 'reserva' || paso === 4 || reservaExpirada) return;
    const intervalo = setInterval(() => {
      setSegundosRestantes((prev) => {
        if (prev <= 1) {
          clearInterval(intervalo);
          setReservaExpirada(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalo);
  }, [vistaActiva, paso, reservaExpirada]);

  // Efecto: mejora de usabilidad - al cambiar de vista/paso volvemos al inicio de la página.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuMovilAbierto(false);
  }, [vistaActiva, paso]);

  // Efecto: persiste usuarios y sesión para mantener la cuenta iniciada (demo localStorage).
  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
  }, [usuarios]);

  useEffect(() => {
    if (usuarioActual) localStorage.setItem(SESSION_KEY, JSON.stringify(usuarioActual));
    else localStorage.removeItem(SESSION_KEY);
  }, [usuarioActual]);

  // Efecto: al iniciar sesión, precarga los datos del titular en el primer visitante.
  useEffect(() => {
    if (!usuarioActual) return;
    setVisitantes((prev) => {
      if (!prev.length) return prev;
      const copia = [...prev];
      if (!copia[0].nombre && !copia[0].documento) {
        copia[0] = { ...copia[0], nombre: usuarioActual.nombre || '', documento: usuarioActual.dni || '', nacionalidad: 'PE' };
      }
      return copia;
    });
  }, [usuarioActual]);

  const formatearTiempo = (seg) => {
    const min = Math.floor(seg / 60);
    const s = seg % 60;
    return `${String(min).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const actualizarVisitante = (index, campo, valor) => {
    const copia = [...visitantes];
    copia[index] = { ...copia[index], [campo]: valor };
    setVisitantes(copia);
  };

  const validarDocumento = (visitante) => {
    if (!visitante.documento.trim()) return { valido: false, error: 'Documento obligatorio' };
    if (visitante.nacionalidad === 'PE') {
      const esDniValido = /^\d{8}$/.test(visitante.documento.trim());
      return esDniValido
        ? { valido: true, error: '' }
        : { valido: false, error: 'El DNI peruano debe tener exactamente 8 dígitos' };
    }
    return visitante.documento.trim().length >= 6
      ? { valido: true, error: '' }
      : { valido: false, error: 'Mínimo 6 caracteres para pasaporte/carné' };
  };

  const todosVisitantesValidos = useMemo(() => {
    return visitantes.every((v) => v.nombre.trim().length >= 3 && validarDocumento(v).valido);
  }, [visitantes]);

  const resumenPrecios = useMemo(() => {
    let nacionales = 0;
    let extranjeros = 0;
    visitantes.forEach((v) => {
      if (v.nacionalidad === 'PE') nacionales++;
      else extranjeros++;
    });

    const subtotalNac = nacionales * circuitoSeleccionado.precioNacional;
    const subtotalExt = extranjeros * circuitoSeleccionado.precioExtranjero;
    return {
      nacionales,
      extranjeros,
      subtotalNac,
      subtotalExt,
      total: subtotalNac + subtotalExt,
    };
  }, [visitantes, circuitoSeleccionado]);

  // La persistencia del boleto se realiza en confirmarPago() para asegurar que el código
  // y los datos se generen en el mismo momento de la confirmación.
  const reiniciarReserva = () => {
    setPaso(1);
    setHorarioSeleccionado('');
    setSegundosRestantes(900);
    setReservaExpirada(false);
    setProcesandoPago(false);
    setUltimaReserva(null);
  };

  const renovarReserva = () => {
    setSegundosRestantes(900);
    setReservaExpirada(false);
    mostrarToast('Reserva renovada por 15 minutos.');
  };

  const confirmarPago = async () => {
    setProcesandoPago(true);
    // Simula el procesamiento del pago para dar retroalimentación clara al usuario.
    await new Promise((resolve) => setTimeout(resolve, 1400));

    const reserva = {
      codigo: generarCodigoReserva(),
      destino: destinoActual.nombre,
      destinoId: destinoActual.id,
      circuito: circuitoSeleccionado.nombre,
      fecha,
      horario: horarioSeleccionado,
      visitantes,
      total: resumenPrecios.total,
      metodoPago,
      creadoEn: new Date().toISOString(),
    };

    setUltimaReserva(reserva);
    setBoletosGuardados((prev) => {
      const actualizados = [reserva, ...prev.filter((b) => b.codigo !== reserva.codigo)].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(actualizados));
      return actualizados;
    });

    setProcesandoPago(false);
    setPaso(4);
    mostrarToast('Pago procesado. Tu boleto fue generado.');
  };

  return (
    <div className="app-wrapper">
      <Header
        vistaActiva={vistaActiva}
        setVistaActiva={setVistaActiva}
        idioma={idioma}
        setIdioma={setIdioma}
        paso={paso}
        segundosRestantes={segundosRestantes}
        formatearTiempo={formatearTiempo}
        menuMovilAbierto={menuMovilAbierto}
        setMenuMovilAbierto={setMenuMovilAbierto}
        usuarioActual={usuarioActual}
        onAbrirAuth={abrirAuth}
        onLogout={handleLogout}
      />

      {vistaActiva === 'catalogo' && (
        <>
          <BuscadorHero
            destinos={DESTINOS_DATA}
            destinoId={destinoId}
            setDestinoId={setDestinoId}
            fecha={fecha}
            setFecha={setFecha}
            cantidad={cantidad}
            setCantidad={setCantidad}
            paso={1}
            onBuscar={() => {
              setVistaActiva('reserva');
              mostrarToast('Selecciona un circuito y horario para continuar.');
            }}
          />
          <CatalogoDestinos
            destinos={DESTINOS_DATA}
            seleccionarDestinoYReservar={seleccionarDestinoYReservar}
          />
        </>
      )}

      {vistaActiva === 'reserva' && (
        <>
          <BuscadorHero
            destinos={DESTINOS_DATA}
            destinoId={destinoId}
            setDestinoId={setDestinoId}
            fecha={fecha}
            setFecha={setFecha}
            cantidad={cantidad}
            setCantidad={setCantidad}
            paso={paso}
            onBuscar={() => mostrarToast('Destino y fecha actualizados.')}
            compacto
          />

          <Stepper paso={paso} />

          <main className="main-grid">
            <div>
              {paso === 1 && (
                <PasoCircuitos
                  destinoActual={destinoActual}
                  circuitoSeleccionado={circuitoSeleccionado}
                  setCircuitoSeleccionado={setCircuitoSeleccionado}
                  fecha={fecha}
                  cantidad={cantidad}
                  horarioSeleccionado={horarioSeleccionado}
                  setHorarioSeleccionado={setHorarioSeleccionado}
                  mostrarToast={mostrarToast}
                />
              )}

              {paso === 2 && (
                <PasoVisitantes
                  cantidad={cantidad}
                  visitantes={visitantes}
                  actualizarVisitante={actualizarVisitante}
                  validarDocumento={validarDocumento}
                  circuitoSeleccionado={circuitoSeleccionado}
                  setPaso={setPaso}
                />
              )}

              {paso === 3 && (
                <PasoPago
                  metodoPago={metodoPago}
                  setMetodoPago={setMetodoPago}
                  setPaso={setPaso}
                  resumenPrecios={resumenPrecios}
                />
              )}

              {paso === 4 && (
                <PasoConfirmacion
                  reserva={ultimaReserva}
                  destinoActual={destinoActual}
                  circuitoSeleccionado={circuitoSeleccionado}
                  fecha={fecha}
                  horarioSeleccionado={horarioSeleccionado}
                  resumenPrecios={resumenPrecios}
                  visitantes={visitantes}
                  reiniciarReserva={reiniciarReserva}
                  onVerBoletos={() => setVistaActiva('mis-boletos')}
                />
              )}
            </div>

            <ResumenCompra
              destinoActual={destinoActual}
              circuitoSeleccionado={circuitoSeleccionado}
              fecha={fecha}
              horarioSeleccionado={horarioSeleccionado}
              resumenPrecios={resumenPrecios}
              paso={paso}
              setPaso={setPaso}
              todosVisitantesValidos={todosVisitantesValidos}
              mostrarToast={mostrarToast}
              procesandoPago={procesandoPago}
              confirmarPago={confirmarPago}
              reservaExpirada={reservaExpirada}
              onContinuarCompra={solicitarCompra}
              usuarioActual={usuarioActual}
            />
          </main>
        </>
      )}

      {vistaActiva === 'mis-boletos' && (
        <ConsultarBoleto ultimaReserva={ultimaReserva} boletosGuardados={boletosGuardados} />
      )}

      {vistaActiva === 'ayuda' && <GuiaVisitante />}

      <Footer setVistaActiva={setVistaActiva} />

      {toastMsg && <div className="toast" role="status" aria-live="polite">{toastMsg}</div>}

      <AuthModal
        abierto={authAbierto}
        modoInicial={authModo}
        onClose={cerrarAuth}
        onLogin={handleLogin}
        onRegister={handleRegister}
        mensaje={authMensaje}
      />

      {reservaExpirada && vistaActiva === 'reserva' && paso < 4 && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Reserva expirada">
          <div className="modal-card">
            <div className="modal-icon">⏱️</div>
            <h3>Tu reserva temporal expiró</h3>
            <p>
              Los cupos se liberan después de 15 minutos para dar oportunidad a otros visitantes.
              Puedes renovar la reserva y continuar con tu compra.
            </p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => { reiniciarReserva(); setVistaActiva('catalogo'); }}>
                Volver al inicio
              </button>
              <button className="btn-primary" onClick={renovarReserva}>
                Renovar reserva
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

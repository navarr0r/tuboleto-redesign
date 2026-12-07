export const DESTINOS_DATA = [
  {
    id: 'machu-picchu',
    nombre: 'Llaqta de Machupicchu',
    region: 'Cusco',
    categoria: 'Sitio Arqueológico',
    imagen: '/img/Machu_Picchu,_Peru.jpg',
    horarioAtencion: '06:00 AM - 05:00 PM',
    ubicacion: 'Cusco, Perú',
    circuitos: [
      {
        id: 'mp-c2',
        nombre: 'Circuito 2 - Ruta Clásica Diseñada',
        duracion: '2h 30m',
        dificultad: 'Moderada',
        precioNacional: 64,
        precioExtranjero: 152,
        puntosClave: ['Foto panorámica clásica', 'Templo del Sol', 'Plaza Sagrada', 'Intihuatana'],
        descripcion: 'Recorrido más completo por la zona urbana y terrazas superiores.',
      },
      {
        id: 'mp-c1',
        nombre: 'Circuito 1 - Panorámico (Terraza Superior)',
        duracion: '1h 30m',
        dificultad: 'Baja',
        precioNacional: 64,
        precioExtranjero: 152,
        puntosClave: ['Mirador Casa del Guardián', 'Vista postal completa'],
        descripcion: 'Ideal para fotografía panorámica sin descenso a la zona urbana.',
      },
      {
        id: 'mp-c3',
        nombre: 'Circuito 3 - Realeza + Montaña Huayna Picchu',
        duracion: '4h 00m',
        dificultad: 'Alta',
        precioNacional: 112,
        precioExtranjero: 200,
        puntosClave: ['Templo del Cóndor', 'Ascenso Huayna Picchu', 'Zona Agrícola'],
        descripcion: 'Incluye ascenso a la montaña Huayna Picchu (solo mayores de 12 años).',
      },
    ],
    horarios: [
      { hora: '06:00 AM', cupos: 45 },
      { hora: '08:00 AM', cupos: 12 },
      { hora: '10:00 AM', cupos: 0 },
      { hora: '12:00 PM', cupos: 38 },
      { hora: '02:00 PM', cupos: 60 },
    ],
  },
  {
    id: 'nasca',
    nombre: 'Mirador Metálico Líneas de Nasca',
    region: 'Ica',
    categoria: 'Patrimonio Mundial',
    imagen: 'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=1200&q=80',
    horarioAtencion: '08:00 AM - 05:00 PM',
    ubicacion: 'Ica, Perú',
    circuitos: [
      {
        id: 'na-1',
        nombre: 'Acceso General Torre de Observación',
        duracion: '45m',
        dificultad: 'Baja',
        precioNacional: 6,
        precioExtranjero: 12,
        puntosClave: ['Geoglifo El Árbol', 'Geoglifo Las Manos', 'Panamericana Sur Km 424'],
        descripcion: 'Observación directa desde la torre metálica oficial del Ministerio de Cultura.',
      },
    ],
    horarios: [
      { hora: '08:30 AM', cupos: 30 },
      { hora: '10:30 AM', cupos: 25 },
      { hora: '03:30 PM', cupos: 40 },
    ],
  },
  {
    id: 'kuelap',
    nombre: 'Fortaleza de Kuélap',
    region: 'Amazonas',
    categoria: 'Sitio Arqueológico',
    imagen: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    horarioAtencion: '08:30 AM - 04:30 PM',
    ubicacion: 'Amazonas, Perú',
    circuitos: [
      {
        id: 'ku-1',
        nombre: 'Ruta Llaqta Kuélap - Sector Sur y Templo Mayor',
        duracion: '2h 00m',
        dificultad: 'Moderada',
        precioNacional: 22,
        precioExtranjero: 35,
        puntosClave: ['Muralla perimetral', 'Templo Mayor', 'Estructuras circulares Chachapoya'],
        descripcion: 'Visita guiada por la fortaleza de piedra en los Andes amazónicos.',
      },
    ],
    horarios: [
      { hora: '09:00 AM', cupos: 18 },
      { hora: '11:30 AM', cupos: 22 },
      { hora: '02:00 PM', cupos: 15 },
    ],
  },
  {
    id: 'pachacamac',
    nombre: 'Santuario Arqueológico de Pachacámac',
    region: 'Lima',
    categoria: 'Museo y Santuario',
    imagen: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80',
    horarioAtencion: '09:00 AM - 04:00 PM',
    ubicacion: 'Lima, Perú',
    circuitos: [
      {
        id: 'pa-1',
        nombre: 'Museo de Sitio + Recorrido Peatonal Templo del Sol',
        duracion: '1h 45m',
        dificultad: 'Baja',
        precioNacional: 15,
        precioExtranjero: 30,
        puntosClave: ['Ídolo de Pachacámac', 'Templo Pintado', 'Acllahuasi'],
        descripcion: 'Principal santuario de la costa central prehispánica al sur de Lima.',
      },
    ],
    horarios: [
      { hora: '09:30 AM', cupos: 40 },
      { hora: '11:30 AM', cupos: 35 },
      { hora: '02:30 PM', cupos: 50 },
    ],
  },
];

export const FAQ_DATA = [
  {
    pregunta: '¿Quiénes acceden a la Tarifa Promocional Perú / CAN?',
    respuesta:
      'Los ciudadanos peruanos, residentes extranjeros en Perú con Carné de Extranjería vigente y ciudadanos de países miembros de la Comunidad Andina (Bolivia, Colombia y Ecuador) presentando su documento nacional o pasaporte.',
  },
  {
    pregunta: '¿Cuál es el tiempo de tolerancia para ingresar en mi horario?',
    respuesta:
      'Para la Llaqta de Machupicchu existe una tolerancia máxima de 30 minutos pasada la hora indicada en su boleto. Pasado ese tiempo no se permite el ingreso ni hay devolución.',
  },
  {
    pregunta: '¿Es obligatorio llevar el documento de identidad físico?',
    respuesta:
      'Sí. El boleto electrónico es personal e intransferible y debe presentarse junto con el DNI, Pasaporte o Carné de Extranjería original registrado al momento de la compra.',
  },
  {
    pregunta: '¿Puedo cambiar la fecha o el titular de mi boleto?',
    respuesta:
      'De acuerdo con el reglamento del Ministerio de Cultura, los boletos emitidos no admiten cambios de titularidad, fecha ni circuito una vez confirmado el pago.',
  },
  {
    pregunta: '¿Cómo recupero mi boleto si perdí el código?',
    respuesta:
      'Puedes consultar tu boleto en la sección "Mis boletos" usando el DNI o documento registrado durante la compra. Recomendamos guardar el código al finalizar la reserva.',
  },
];

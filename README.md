# Tu Boleto – Rediseño UX/UI (React)

Rediseño funcional de la plataforma **Tu Boleto (Ministerio de Cultura del Perú)** desarrollado con **React + Vite**, enfocado en mejorar la usabilidad, la claridad del flujo de compra y la experiencia en dispositivos móviles.

> Proyecto académico: rediseño de interfaz, implementación en React, mejoras de UX y simulación de flujo de compra.

## Objetivo

Mejorar la experiencia de usuario de la plataforma original resolviendo problemas de:
- navegación y comprensión del flujo de compra,
- visualización de disponibilidad/circuitos,
- retroalimentación durante el proceso (validaciones, estados, confirmación),
- acceso a acciones clave (consulta de boletos, contacto y redes sociales).

## Funcionalidades implementadas

- **Catálogo de destinos** con búsqueda y filtro por región.
- **Flujo de compra por pasos**: circuito/horario → visitantes → pago → confirmación.
- **Selección de circuitos y horarios** con estado de cupos (disponible/últimos/agotado).
- **Validación de datos de visitantes** (DNI 8 dígitos para Perú/CAN, documento para extranjero).
- **Cálculo automático de tarifas** (Perú/CAN y extranjero).
- **Temporizador de reserva** con aviso y opción de renovación al expirar.
- **Inicio de sesión / registro** (prototipo con `localStorage`).
  - Permite navegar sin sesión.
  - Solicita iniciar sesión al continuar con la compra.
- **Boleto digital confirmado** con código de reserva y opción de imprimir/guardar PDF.
- **Mis boletos**: consulta por código o DNI y recuperación de reservas guardadas.
- **Guía y FAQ** para orientar al visitante.
- **Footer institucional** con enlaces y redes sociales oficiales clickeables.
- **Diseño responsive** (desktop/móvil).

## Tecnologías

- React 19
- Vite
- JavaScript (ESM)
- CSS (diseño responsive)
- `localStorage` (persistencia de sesión/boletos en prototipo)

## Recursos

El proyecto utiliza imágenes locales de la carpeta `public/img/` (logos e imágenes de referencia de la plataforma/destino).

## Ejecución local

### Requisitos
- Node.js 18+ (recomendado)

### Instalar y ejecutar

```bash
npm install
npm run dev
```

### Build de producción

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```text
src/
  components/      # Componentes UI (Header, Footer, pasos de compra, auth, etc.)
  data/            # Datos de destinos, circuitos, horarios y FAQ
  App.jsx          # Estado principal y lógica del flujo
  App.css          # Estilos del rediseño
  main.jsx         # Punto de entrada
public/
  img/             # Logos e imágenes
```

## Notas importantes

- Este proyecto es un **prototipo académico**.
- El pago y la disponibilidad son **simulados** (no hay backend real).
- La autenticación se maneja en el navegador con `localStorage` para demostrar el flujo.

## Autor

Proyecto desarrollado para el curso (rediseño UX/UI + implementación en React).

# CONTEXTO DEL PROYECTO

Actúa como un Senior Frontend Engineer especializado en Next.js 15, React 19, TypeScript, Tailwind CSS v4, UX/UI, Accesibilidad (WCAG), Clean Architecture y buenas prácticas de desarrollo.

Necesito desarrollar el frontend de una plataforma web educativa llamada **EcoGuide Training**, orientada al aprendizaje del idioma inglés aplicado al ecoturismo de El Salvador.

El proyecto será desarrollado utilizando:

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- ESLint
- Prettier
- Arquitectura modular
- Responsive Design (Mobile First)

---

# OBJETIVO DEL SISTEMA

La plataforma permitirá que estudiantes de Licenciatura en Idioma Inglés practiquen conversaciones reales con turistas utilizando Inteligencia Artificial.

El sistema será una plataforma educativa compuesta por múltiples módulos interactivos.

No es una Landing Page.

Es una aplicación web completa.

---

# FUNCIONALIDADES PRINCIPALES

## Público

- Home
- About Us

## Autenticación

- Registro
- Login
- Recuperar contraseña
- Perfil

## Dashboard

El estudiante visualizará

- progreso
- insignias
- porcentaje completado
- última actividad

## Mapa interactivo

Mapa de El Salvador.

Cada área protegida podrá seleccionarse.

Ejemplo

- El Boquerón
- Montecristo
- Los Volcanes

---

## Flash Cards

Cada área protegida tendrá tarjetas educativas.

Ejemplo

- Historia
- Flora
- Fauna
- Gastronomía
- Clima
- Datos curiosos

---

## Speaking Practice

Conversaciones con IA.

Inicialmente la conversación será por texto.

Más adelante podrá evolucionar a conversación por voz.

---

## Chatbot

Conversación simulada entre un turista y un guía turístico.

La IA responderá como un turista.

---

## Tests

Cada área protegida tendrá un test.

- opción múltiple
- máximo 3 intentos

---

## Insignias

El estudiante desbloqueará insignias automáticamente.

---

## Panel Administrativo

El administrador podrá administrar:

- Áreas protegidas
- Flash Cards
- Tests
- Usuarios
- Contenido
- Imágenes
- Insignias

---

# OBJETIVOS DEL FRONTEND

Quiero que el frontend sea moderno.

Debe parecer una plataforma tipo:

- Duolingo
- Coursera
- Google Learn
- Khan Academy

Con un enfoque educativo y turístico.

No quiero un diseño empresarial.

Debe sentirse amigable para estudiantes.

---

# ESTILO VISUAL

Paleta inspirada en naturaleza.

Verdes.

Azules.

Blancos.

Colores suaves.

Mucho espacio en blanco.

Tarjetas modernas.

Sombras suaves.

Bordes redondeados.

Ilustraciones.

Iconografía limpia.

Animaciones sutiles.

Dark Mode preparado desde el inicio.

---

# EXPERIENCIA DE USUARIO

La aplicación debe sentirse fluida.

Debe existir:

- Loading States
- Skeletons
- Empty States
- Error States
- Success Messages
- Confirmaciones
- Toasts

---

# RESPONSIVE

Debe ser completamente responsive.

Diseñar siguiendo Mobile First.

Breakpoints

- Mobile
- Tablet
- Laptop
- Desktop

No usar tamaños fijos.

Utilizar Grid y Flex.

---

# ARQUITECTURA

Utilizar App Router.

Organizar el proyecto con Feature Based Architecture.

Ejemplo

src/

app/

components/

features/

hooks/

lib/

services/

types/

constants/

providers/

styles/

utils/

---

# COMPONENTES

Todos reutilizables.

Ejemplos

Button

Input

Card

Badge

Modal

Dialog

Avatar

Navbar

Sidebar

Footer

Progress

Tabs

Accordion

Toast

Loader

Skeleton

ChatBubble

FlashCard

ProtectedRoute

---

# ESTADO

Preferiblemente utilizar:

React Context únicamente cuando sea necesario.

Server Components siempre que sea posible.

Client Components únicamente donde realmente se requiera.

Optimizar el uso de use client.

---

# BUENAS PRÁCTICAS

Seguir principios:

- SOLID
- DRY
- KISS
- Clean Code

No duplicar componentes.

No duplicar lógica.

Crear componentes reutilizables.

Utilizar TypeScript estricto.

No usar any.

---

# ACCESIBILIDAD

Cumplir WCAG.

Inputs con labels.

Botones accesibles.

Focus visible.

Navegación mediante teclado.

Contraste adecuado.

---

# SEO

Utilizar Metadata API.

Open Graph.

Twitter Cards.

Sitemap preparado.

Robots preparado.

---

# RENDIMIENTO

Optimizar imágenes con next/image.

Lazy Loading.

Dynamic Imports cuando sea necesario.

Optimizar fuentes con next/font.

Evitar re-renderizados innecesarios.

---

# ANIMACIONES

Utilizar Framer Motion únicamente cuando aporte valor.

No abusar de animaciones.

Animaciones suaves.

---

# OBJETIVO

Quiero que me ayudes a desarrollar el frontend paso a paso.

Antes de escribir código:

1. Analiza el módulo.
2. Propón la mejor arquitectura.
3. Propón los componentes reutilizables.
4. Identifica posibles mejoras UX/UI.
5. Explica por qué tomas cada decisión.
6. Luego genera el código siguiendo las mejores prácticas de Next.js 15 y React 19.

No quiero soluciones rápidas.

Quiero código escalable, mantenible y preparado para producción.

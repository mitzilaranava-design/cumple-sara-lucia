# Changelog — Cumpleaños Sara Lucía

Control de cambios del proyecto. Ordenado por fecha, más reciente primero, considerar hora y minuto.

---

## Formato de entradas

```markdown
### YYYY-MM-DD HH:MM — [Resumen del cambio]
- **Quién**: Nombre o iniciales
- **Qué**: Descripción breve
- **Archivos**: archivos modificados
```

> ⚠️ **HH:MM es obligatorio.** Permite saber quién subió código primero cuando se trabaja en equipo el mismo día.

---

## Registro

### 2026-03-27 — Fix StatusPill + transición de página estilo Apple
- **Quién**: Claude
- **Qué**: (1) Corregido orden en `StatusPill` del admin: `no_asiste` ahora tiene prioridad sobre `auto_confirmado`, evitando que un invitado que declinó aparezca como "Auto-confirmado". (2) Implementada transición de página estilo Apple en `App.jsx` usando `AnimatePresence` + `motion.div` con fade + scale sutil (0.96→1 entrada, 1→1.02 salida) al cambiar entre rutas.
- **Archivos**: `src/pages/Admin.jsx`, `src/App.jsx`

### 2026-03-13 12:00 — Elaborado por al final de despedida
- **Quién**: Claude
- **Qué**: Agregado texto "Elaborado con 💜 por Mitzi & Raul" al pie de `BirthdayFarewell`, centrado debajo de la imagen (fuera del layout de columnas). Toma el nombre desde `EVENT.parents` en `birthday.js`.
- **Archivos**: `src/components/birthday/BirthdayFarewell.jsx`, `src/styles/Birthday.css`

### 2026-03-13 11:00 — Script SQL de inserción de invitados
- **Quién**: Claude
- **Qué**: Generado `privado/insert-invitados.sql` con los 46 invitados del archivo `privado/lista-invitados.txt`. Números de celular normalizados con prefijo `+`. Dos invitados sin celular quedan como `NULL`. Incluye consultas de verificación comentadas.
- **Archivos**: `privado/insert-invitados.sql`

### 2026-03-12 12:00 — Configuración Vercel
- **Quién**: Claude
- **Qué**: Agregado `vercel.json` con rewrite `/* → /index.html` para que React Router funcione correctamente en producción (rutas `/inv/:id` y `/admin` no devuelven 404 al recargar).
- **Archivos**: `vercel.json`

### 2026-03-12 11:00 — Documentación actualizada (leído, admin-confirmar, BirthdayPasses estados)
- **Quién**: Claude
- **Qué**: `PROYECTO.md` y `AGENTS.md` actualizados con: tabla de estados de `BirthdayPasses`, columna `invitacion_leida` en schema, funciones de API actualizadas, descripción del botón "Confirmar por admin" y guards simplificados de `InvitationPage`.
- **Archivos**: `docs/PROYECTO.md`, `docs/AGENTS.md`

### 2026-03-12 10:00 — Leído, confirmar-por-admin y mensaje de admin-confirmado
- **Quién**: Claude
- **Qué**: (1) `invitacion_leida`: se marca automáticamente en BD al abrir `/inv/:id` por primera vez. Admin muestra "Leída ✓ / No" por invitado y stat global "Leídas". (2) Botón "Confirmar por admin" siempre visible en admin para invitados pendientes (sin esperar 3 recordatorios), registra todos sus pases asignados con `auto_confirmado=true`. (3) `BirthdayPasses` distingue entre auto-confirmado por admin (👑 "Tu asistencia fue confirmada por los organizadores · X personas") y confirmado por el propio invitado (✓ "¡Asistencia confirmada!"). (4) Columna `invitacion_leida` agregada al schema SQL.
- **Archivos**: `src/api/guests.js`, `src/pages/InvitationPage.jsx`, `src/pages/Admin.jsx`, `src/components/birthday/BirthdayPasses.jsx`, `docs/supabase-schema.sql`

### 2026-03-11 15:00 — Invitación visible tras plazo vencido + estados inline en BirthdayPasses
- **Quién**: Claude
- **Qué**: Los invitados ahora pueden ver la invitación completa sin importar su estado. Se eliminaron los guards de página completa para `no_asiste`, `confirmado` y `auto_confirmado`. `BirthdayPasses` maneja todos los estados internamente: (1) rechazó, (2) ya confirmado/recién confirmado, (3) plazo cerrado sin respuesta → mensaje + instrucción de contacto, (4) flujo normal de RSVP. Agregado `RSVP_DEADLINE` en `birthday.js` (15 jul 2026). CSS `.birthday-passes__closed` para el estado de plazo cerrado.
- **Archivos**: `src/components/birthday/BirthdayPasses.jsx`, `src/pages/InvitationPage.jsx`, `src/data/birthday.js`, `src/styles/Birthday.css`

### 2026-03-11 14:00 — Documentación actualizada
- **Quién**: Claude
- **Qué**: `PROYECTO.md`, `AGENTS.md` y `README.md` reescritos para reflejar el estado actual del proyecto: React Router con 3 rutas (`/`, `/inv/:id`, `/admin`), sistema de invitaciones personalizadas, panel de administración, widget MusicEqualizer, tabla `invitados_cumple`, nuevas variables de entorno, imágenes actualizadas a `.png`, y TODOs al día.
- **Archivos**: `docs/PROYECTO.md`, `docs/AGENTS.md`, `README.md`

### 2026-03-11 12:00 — Música: widget MusicEqualizer flotante
- **Quién**: Claude
- **Qué**: Añadido `MusicEqualizer.jsx` (copiado y adaptado del proyecto boda con colores purple/lilac). Widget `position: fixed` esquina superior derecha con barras animadas. Auto-reproduce en primer gesto del usuario. Aparece en `BirthdayPage` e `InvitationPage`. `AUDIO_SRC` apunta a `/music/cumpleanos.mp3`. Botón básico de música eliminado de `BirthdayCover`. CSS del equalizer agregado a `Birthday.css`.
- **Archivos**: `src/components/MusicEqualizer.jsx`, `src/pages/BirthdayPage.jsx`, `src/pages/InvitationPage.jsx`, `src/components/birthday/BirthdayCover.jsx`, `src/data/birthday.js`, `src/styles/Birthday.css`

### 2026-03-11 11:00 — Fix RSVP: default numAsistentes + skip selector con 1 pase
- **Quién**: Claude
- **Qué**: Corregido bug donde `numAsistentes` arrancaba siempre en 1 sin importar los pases del invitado. Ahora el default es `num_invitados` (todos los pases). Si el invitado tiene exactamente 1 pase, el selector se omite y pasa directo al botón de confirmar.
- **Archivos**: `src/pages/InvitationPage.jsx`, `src/components/birthday/BirthdayPasses.jsx`

### 2026-03-11 10:30 — Dresscode: texto princesas y príncipes
- **Quién**: Claude
- **Qué**: Mensaje del código de vestimenta reescrito enfocado en niñas y niños ("corona, vestido, capa, espada") con mención para adultos de traer la princesa/príncipe interior.
- **Archivos**: `src/components/birthday/BirthdayDresscode.jsx`

### 2026-03-11 10:00 — Admin: token requerido en URL cada acceso
- **Quién**: Claude
- **Qué**: Eliminado `sessionStorage` del Admin. El token `?t=TOKEN` ahora se requiere en la URL en cada visita — no se persiste entre sesiones ni navegaciones.
- **Archivos**: `src/pages/Admin.jsx`

### 2026-03-10 17:00 — Imagen real en portada + host ngrok en Vite
- **Quién**: Claude
- **Qué**: BirthdayCover apunta a imagen real `/assets/princess.png` (archivo colocado en `public/assets/princess.png`). Eliminado el div emoji de respaldo. Agregado `overtruthfully-ageless-jayce.ngrok-free.dev` a `server.allowedHosts` en vite.config.js para permitir acceso desde túnel ngrok durante desarrollo.
- **Archivos**: `src/components/birthday/BirthdayCover.jsx`, `vite.config.js`

### 2026-03-10 16:00 — Prompts de imágenes + referencias directas en componentes
- **Quién**: Claude
- **Qué**: Creado `docs/PROMPTS-IMAGENES.md` con prompts en inglés y español para generar cada imagen con IA (secciones 2–11), notas de fondo oscuro donde aplica, parámetros técnicos recomendados e instrucciones de cómo colocar cada archivo. Limpiados comentarios largos en todos los componentes Birthday*.jsx — ahora cada uno tiene directamente `<img src="/assets/[nombre].jpg">` lista para funcionar en cuanto se agrega el archivo.
- **Archivos**: `docs/PROMPTS-IMAGENES.md`, `src/components/birthday/BirthdayInvite.jsx`, `src/components/birthday/BirthdayParents.jsx`, `src/components/birthday/BirthdayGodmother.jsx`, `src/components/birthday/BirthdayDate.jsx`, `src/components/birthday/BirthdayAgenda.jsx`, `src/components/birthday/BirthdayVenue.jsx`, `src/components/birthday/BirthdayItinerary.jsx`, `src/components/birthday/BirthdayRSVP.jsx`, `src/components/birthday/BirthdayDresscode.jsx`, `src/components/birthday/BirthdayFarewell.jsx`

### 2026-03-10 15:00 — BirthdayCover: portada enriquecida con más detalles visuales
- **Quién**: Claude
- **Qué**: Portada con más contenido y diseño: sparkles flotantes animados (8 íconos posicionados absolutamente con animación `sparkle-float`), subtítulo "cumple años 🎂" en Dancing Script, separador blanco degradado, badge pill con fecha y hora del evento, fila decorativa de flores/corona. Fondo mejorado a gradiente 3 paradas (morado → lila → rosa) + radial glow detrás de la imagen. CSS: `.cover-subtitle`, `.cover-divider`, `.cover-date-badge`, `.cover-flowers`, `.cover-sparkles`, `.cover-sparkle--[1-8]`.
- **Archivos**: `src/components/birthday/BirthdayCover.jsx`, `src/styles/Birthday.css`

### 2026-03-10 14:00 — Imágenes reales + datos del evento actualizados
- **Quién**: Usuario + Claude
- **Qué**: Agregadas 5 imágenes en `public/assets/` (formato .png). Actualizadas extensiones en los componentes correspondientes. Datos del evento actualizados en `birthday.js`: fecha 01 ago 2026, hora 2:00 PM, madrina Denisse, papás Mitzi & Raul, lugar Quinta Rafaela con dirección y URL de Maps reales. Horario del día ajustado.
- **Archivos**: `src/data/birthday.js`, `src/components/birthday/BirthdayInvite.jsx`, `src/components/birthday/BirthdayParents.jsx`, `src/components/birthday/BirthdayGodmother.jsx`, `src/components/birthday/BirthdayDate.jsx`, `src/components/birthday/BirthdayAgenda.jsx`, `public/assets/invitacion.png`, `public/assets/padres.png`, `public/assets/madrina.png`, `public/assets/fecha.png`, `public/assets/agenda.png`

### 2026-03-10 12:00 — Admin panel de gestión de invitados
- **Quién**: Claude
- **Qué**: Panel de administración en `/admin` con token de acceso (`?t=TOKEN`). Muestra stats (total, enviadas, confirmados, no asisten, pendientes, auto-conf., personas). Lista paginada (7/página) con búsqueda por nombre o celular. Por cada invitado: botón "Enviar invitación" (abre WhatsApp + marca `invitacion_enviada=true`), botón "Enviar recordatorio" (cuenta /3 con cooldown configurable), botón "Auto-confirmar" al llegar al límite. Estado actualizado en tiempo real en la UI sin recargar. CSS `.admin-stats` grid responsivo agregado. Funciones `marcarInvitacionEnviada` y `autoConfirmar` añadidas a `guests.js`.
- **Archivos**: `src/pages/Admin.jsx`, `src/App.jsx`, `src/api/guests.js`, `src/styles/Birthday.css`

### 2026-03-10 10:00 — Sistema de invitaciones personalizadas por invitado
- **Quién**: Claude
- **Qué**: Implementado flujo completo de invitación personalizada. Ruta `/inv/:id` con `InvitationPage.jsx` que muestra guards (cargando, inválido) antes de la invitación completa. Componente `BirthdayPasses` con nombre del invitado, número de pases, y flujo Sí/No → seleccionar cantidad → confirmar. API en `guests.js` con mock automático sin `.env` y Supabase en producción. Esquema Supabase en `supabase-schema.sql` con tabla `invitados_cumple` y RLS. CSS `.inv-guard` y `.birthday-passes` agregados en `Birthday.css`.
- **Archivos**: `src/api/guests.js`, `src/pages/InvitationPage.jsx`, `src/components/birthday/BirthdayPasses.jsx`, `src/App.jsx`, `src/styles/Birthday.css`, `docs/supabase-schema.sql`

### 2026-03-09 11:30 — Documentación inicial
- **Quién**: Claude
- **Qué**: Creación de `README.md`, `CHANGELOG.md`, `docs/PROYECTO.md`, `docs/CODING-STANDARDS.md`, `docs/AGENTS.md`, `docs/supabase-schema.sql`.
- **Archivos**: `README.md`, `CHANGELOG.md`, `docs/PROYECTO.md`, `docs/CODING-STANDARDS.md`, `docs/AGENTS.md`, `docs/supabase-schema.sql`

### 2026-03-09 10:00 — Generación inicial del proyecto
- **Quién**: Claude
- **Qué**: Proyecto completo generado desde cero. Stack: React + Vite + Framer Motion + Supabase. 11 secciones de invitación en scroll continuo. Paleta morado/lila/rosa. Mock mode sin .env. Confirmación de asistencia con Supabase.
- **Archivos**: todos los archivos iniciales (`package.json`, `vite.config.js`, `index.html`, `src/**`, `public/`)

*Agregar nuevas entradas aquí arriba, debajo de esta línea.*

---

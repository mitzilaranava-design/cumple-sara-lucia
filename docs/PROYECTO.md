# Proyecto: Cumpleaños Sara Lucía — Documentación completa

Invitación digital de cumpleaños personalizada por invitado. Diseño tipo tarjeta real con scroll continuo, tema princesa morado/lila/rosa, música automática y panel de administración.

---

## Contexto general

| Campo | Valor |
|---|---|
| Evento | 3er Cumpleaños de Sara Lucía |
| Fecha | 01 de agosto de 2026, 2:00 PM |
| Lugar | Quinta Rafaela, Tetecolala, Mor. |
| Stack | React 19 + Vite 7 + Framer Motion 11 + Supabase |
| Rutas | `/` · `/inv/:id` · `/admin` |
| BD | Supabase tabla `invitados_cumple` (mock si no hay `.env`) |
| Fuentes | Playfair Display, Poppins, Dancing Script (Google Fonts) |
| Paleta | Morado `#7c3aed`, lila `#ddd6fe`, rosa `#ec4899` |

---

## Arquitectura

### Rutas — App.jsx

```
App.jsx (React Router)
  ├── /           → BirthdayPage.jsx     ← página pública de cumpleaños
  ├── /inv/:id    → InvitationPage.jsx   ← invitación personalizada por invitado
  └── /admin      → Admin.jsx            ← panel de gestión (requiere ?t=TOKEN)
```

### Página pública — BirthdayPage.jsx

11 secciones apiladas verticalmente con scroll normal (no snap). El `MusicEqualizer` flota en la esquina superior derecha.

```
BirthdayPage.jsx
  ├── MusicEqualizer          ← widget flotante de música (fixed, esquina superior derecha)
  ├── BirthdayCover           ← portada con nombre, imagen, sparkles
  ├── BirthdayInvite          ← mensaje "Están invitados"
  ├── BirthdayParents         ← papás
  ├── BirthdayGodmother       ← madrina
  ├── BirthdayDate            ← fecha + countdown + Google Calendar
  ├── BirthdayAgenda          ← timeline del día
  ├── BirthdayVenue           ← lugar + mapa
  ├── BirthdayRSVP            ← sección RSVP genérica (página pública)
  ├── BirthdayDresscode       ← código de vestimenta
  └── BirthdayFarewell        ← despedida
```

### Invitación personalizada — InvitationPage.jsx

Acceso por UUID único: `/inv/:id`. Carga datos del invitado desde Supabase y muestra las mismas 11 secciones, pero con `BirthdayPasses` en lugar de `BirthdayRSVP`.

**Guards (solo loading e inválido son pantalla completa):**

| Estado | Pantalla |
|---|---|
| Cargando | Spinner 👑 — pantalla completa |
| ID inválido | "Este enlace no es válido" — pantalla completa |
| Cualquier otro | Invitación completa visible; `BirthdayPasses` maneja el estado |

Al cargar un invitado válido se marca `invitacion_leida = true` en BD (solo si no estaba marcada).

**Estados en BirthdayPasses (en orden de prioridad):**

| Condición | Ícono | Mensaje |
|---|---|---|
| `no_asiste` (BD) o recién rechazó | 💜 | "Gracias por avisarnos" |
| `confirmado && auto_confirmado` (BD) | 👑 | "Tu asistencia fue confirmada por los organizadores · X personas" |
| `confirmado && !auto_confirmado` (BD) o recién confirmó | ✓ | "¡Asistencia confirmada! · X personas" |
| Plazo vencido (`RSVP_DEADLINE`), sin respuesta | 🎂 | "El plazo para confirmar ha cerrado" |
| Plazo abierto, sin respuesta | — | Botones Sí / No (flujo normal) |

**Flujo normal (plazo abierto):**
```
Botón "Confirmar asistencia"
  → Si num_invitados > 1: selector de cantidad (default = num_invitados)
  → Botón "Confirmar" → confirmarAsistencia(id, numAsistentes)
  → Muestra estado "Confirmado ✓" inline

Botón "No podré asistir"
  → Confirmación de rechazo
  → marcarNoAsiste(id) → Muestra estado "Rechazado 💜" inline
```

### Panel de administración — Admin.jsx

Acceso: `/admin?t=TOKEN` (token requerido en URL cada vez, no se persiste).

**Funcionalidades:**
- Stats: total, enviadas, leídas, confirmados, no asisten, pendientes, auto-conf., personas
- Lista paginada (7/página) con búsqueda por nombre o celular
- Por invitado:
  - "Enviar invitación" — abre WhatsApp preescrito + marca `invitacion_enviada`
  - "Leída ✓ / No" — refleja si el invitado abrió el link
  - "Enviar recordatorio" — máx 3, cooldown configurable (`VITE_REMINDER_INTERVAL_MINUTES`)
  - "Confirmar por admin" — siempre visible para pendientes; registra todos sus pases con `auto_confirmado=true`
- Estado actualizado en UI sin recargar página

### Datos centralizados — src/data/birthday.js

```js
EVENT_DATE  → Date object con fecha y hora del evento
AUDIO_SRC   → "/music/cumpleanos.mp3" (null para deshabilitar)
EVENT       → objeto con name, age, parents, godmother, venue, schedule, rsvpDeadline
fadeUp      → preset de animación compartido entre todos los componentes
```

### API de invitados — src/api/guests.js

| Función | Descripción |
|---|---|
| `getGuest(id)` | Obtiene un invitado por ID |
| `getAllGuests()` | Lista todos (usado por Admin) |
| `confirmarAsistencia(id, num)` | Confirma asistencia con número de personas |
| `marcarNoAsiste(id)` | Registra que no asistirá |
| `marcarInvitacionEnviada(id)` | Marca que se envió la invitación por WhatsApp |
| `marcarInvitacionLeida(id)` | Marca que el invitado abrió el link (llamado automáticamente) |
| `marcarRecordatorio(id)` | Incrementa contador de recordatorios |
| `autoConfirmar(id)` | Confirma con todos sus pases (`auto_confirmado=true`) |

Mock automático: si `supabase === null` (sin `.env`), todas las funciones usan `MOCK_GUESTS` con delay simulado.

### Música — MusicEqualizer

Componente flotante (`position: fixed`, esquina superior derecha). Auto-reproduce en el primer gesto del usuario (click/scroll/touch). Muestra barras animadas al estar reproduciendo.

- Archivo: `public/music/cumpleanos.mp3`
- Activar/desactivar: `AUDIO_SRC` en `src/data/birthday.js`
- Si `AUDIO_SRC = null`, el widget no aparece

---

## Paleta de colores

| Variable | Valor | Uso |
|---|---|---|
| `--color-purple` | `#7c3aed` | Botones primarios, títulos, timeline |
| `--color-purple-dark` | `#5b21b6` | Hover botones, fondo date section |
| `--color-purple-light` | `#a78bfa` | Bordes sutiles |
| `--color-lilac` | `#ddd6fe` | Bordes de tarjetas |
| `--color-lilac-light` | `#ede9fe` | Fondos alternos |
| `--color-pink` | `#ec4899` | Subtítulos script, acentos |
| `--color-pink-light` | `#fbcfe8` | Detalles en fondos oscuros |
| `--color-pink-soft` | `#fdf2f8` | Fondos alternos |
| `--color-bg` | `#faf5ff` | Fondo global |
| `--color-text` | `#1e1b4b` | Texto principal |
| `--color-text-muted` | `#6b7280` | Texto secundario |

---

## Tipografías

| Variable | Fuente | Uso |
|---|---|---|
| `--font-serif` | Playfair Display | Títulos principales (`birthday-title`) |
| `--font-sans` | Poppins | Cuerpo, botones, labels |
| `--font-script` | Dancing Script | Subtítulos decorativos (`birthday-script`) |

---

## Variables de entorno

| Variable | Propósito |
|---|---|
| `VITE_SUPABASE_URL` | URL del proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave anon de Supabase |
| `VITE_ADMIN_TOKEN` | Token para acceder al panel `/admin?t=TOKEN` |
| `VITE_SITE_URL` | URL base del sitio (para links de WhatsApp) |
| `VITE_REMINDER_INTERVAL_MINUTES` | Cooldown entre recordatorios (default: 10080 = 7 días) |

Ver `.env.example`. Nunca commitear `.env`.

---

## Layout de imágenes

Cada sección (excepto portada) usa `.section-row` con imagen lateral alternada.

| Sección | Posición imagen | Archivo | Estado |
|---|---|---|---|
| BirthdayCover | Centro (retrato oval) | `princess.png` | ✅ |
| BirthdayInvite | Izquierda | `invitacion.png` | ✅ |
| BirthdayParents | Derecha | `padres.png` | ✅ |
| BirthdayGodmother | Izquierda | `madrina.png` | ✅ |
| BirthdayDate | Derecha | `fecha.png` | ✅ |
| BirthdayAgenda | Izquierda | `agenda.png` | ✅ |
| BirthdayVenue | Derecha | `salon.jpg` | ⏳ |
| BirthdayItinerary | Izquierda | `itinerario.jpg` | ⏳ |
| BirthdayRSVP | Derecha | `confirmacion.jpg` | ⏳ |
| BirthdayDresscode | Izquierda | `vestimenta.jpg` | ⏳ |
| BirthdayFarewell | Derecha | `despedida.png` | ⏳ |

- **Móvil** (`< 640px`): imagen arriba, contenido abajo.
- **Desktop** (`≥ 640px`): lado a lado, texto alineado a la izquierda.

---

## Supabase — tabla invitados_cumple

Ver `docs/supabase-schema.sql` para el script completo con RLS.

Columnas clave:

| Columna | Tipo | Descripción |
|---|---|---|
| `id` | text (UUID) | Token único — se usa en `/inv/:id` |
| `nombre` | text | Nombre del invitado |
| `celular` | text | Celular para WhatsApp |
| `num_invitados` | integer | Pases asignados |
| `num_confirmados` | integer | Personas que confirman venir |
| `confirmado` | boolean | True cuando confirma asistencia |
| `no_asiste` | boolean | True cuando declina |
| `auto_confirmado` | boolean | True si fue confirmado manualmente por el admin |
| `invitacion_enviada` | boolean | True cuando el admin envió la invitación por WhatsApp |
| `invitacion_leida` | boolean | True cuando el invitado abrió `/inv/:id` por primera vez |
| `recordatorios_enviados` | integer | Contador de recordatorios (máx 3) |
| `ultimo_recordatorio` | timestamptz | Fecha del último recordatorio |

RLS: anon puede SELECT y UPDATE. INSERT/DELETE solo vía service_role (admin o SQL directo).

---

## Desarrollo con ngrok

`vite.config.js` tiene `server.allowedHosts` configurado:
```
overtruthfully-ageless-jayce.ngrok-free.dev
```
Si el túnel cambia, actualizar ese valor en `vite.config.js`.

---

## Flujo de trabajo recomendado

1. Correr `docs/supabase-schema.sql` en el SQL Editor de Supabase.
2. Agregar variables en `.env` (ver `.env.example`).
3. Agregar invitados en Supabase (INSERT desde SQL Editor — el ID se genera automáticamente).
4. Copiar el ID → link de invitación: `https://tu-dominio/inv/{id}`.
5. Abrir `/admin?t=TOKEN` → enviar invitación por WhatsApp desde ahí.
6. Agregar fotos pendientes en `public/assets/` (ver tabla de imágenes).
7. Colocar música en `public/music/cumpleanos.mp3`.

---

## Pendientes / TODOs

- [x] Datos reales del evento en `birthday.js` ✅
- [x] Foto de portada `princess.png` ✅
- [x] Imágenes secciones 2–6 (invitacion, padres, madrina, fecha, agenda) ✅
- [x] Sistema de invitaciones personalizadas (`/inv/:id`) ✅
- [x] Panel de administración (`/admin`) ✅
- [x] Música con widget equalizer ✅
- [ ] Imágenes secciones 7–11 (salon, itinerario, confirmacion, vestimenta, despedida)
- [ ] Colocar archivo `public/music/cumpleanos.mp3`
- [ ] Confirmar/corregir `rsvpDeadline` (actualmente "10 de agosto de 2025" → debe ser 2026)
- [ ] Deploy (Vercel recomendado — agregar env vars en panel)

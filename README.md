# Cumpleaños Sara Lucía — Invitación Digital

Invitación de cumpleaños interactiva y personalizada por invitado. Una página con scroll continuo, widget de música, cuenta regresiva, confirmación de asistencia personalizada y panel de administración. Tema visual: morado, lila y rosa.

---

## Stack

- **React 19** + **Vite 7**
- **Framer Motion 11** — animaciones fadeUp por sección
- **React Router 7** — rutas `/`, `/inv/:id`, `/admin`
- **@supabase/supabase-js 2** — invitaciones personalizadas (modo mock sin `.env`)
- **Google Fonts** — Playfair Display, Poppins, Dancing Script

---

## Estructura del proyecto

```
cumple-sara-lucia/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── CHANGELOG.md
├── README.md
├── docs/
│   ├── PROYECTO.md           ← arquitectura y documentación completa
│   ├── CODING-STANDARDS.md   ← reglas de código
│   ├── AGENTS.md             ← guía para agentes IA
│   ├── PROMPTS-IMAGENES.md   ← prompts para generar imágenes con IA
│   └── supabase-schema.sql   ← script de BD + RLS
├── public/
│   ├── assets/               ← imágenes de las secciones
│   └── music/
│       └── cumpleanos.mp3    ← archivo de música (agregar aquí)
└── src/
    ├── App.jsx               ← rutas React Router
    ├── data/
    │   └── birthday.js       ← TODOS los datos del evento (editar aquí)
    ├── lib/
    │   └── supabase.js       ← cliente Supabase (null si sin .env)
    ├── api/
    │   └── guests.js         ← getGuest, confirmarAsistencia, etc. + mock
    ├── utils/
    │   └── calendar.js       ← openGoogleCalendar()
    ├── styles/
    │   ├── variables.css     ← paleta de colores + fuentes
    │   └── Birthday.css      ← estilos de todas las secciones
    ├── components/
    │   ├── MusicEqualizer.jsx ← widget flotante de música
    │   ├── Countdown.jsx      ← contador regresivo
    │   └── birthday/          ← 11 secciones de la invitación
    └── pages/
        ├── BirthdayPage.jsx   ← página pública (/)
        ├── InvitationPage.jsx ← invitación personalizada (/inv/:id)
        └── Admin.jsx          ← panel de gestión (/admin)
```

---

## Rutas

| Ruta | Descripción | Acceso |
|---|---|---|
| `/` | Página pública de cumpleaños | Todos |
| `/inv/:id` | Invitación personalizada por invitado | Con link único |
| `/admin?t=TOKEN` | Panel de administración | Solo con token |

---

## Secciones de la invitación

| # | Componente | Descripción |
|---|---|---|
| 1 | `BirthdayCover` | Portada con nombre, imagen, sparkles y badges |
| 2 | `BirthdayInvite` | Mensaje "Están invitados" |
| 3 | `BirthdayParents` | Imagen y nombres de los papás |
| 4 | `BirthdayGodmother` | Agradecimiento a la madrina |
| 5 | `BirthdayDate` | Fecha + countdown + Google Calendar |
| 6 | `BirthdayAgenda` | Timeline del día |
| 7 | `BirthdayVenue` | Lugar, hora y botón "Abrir Mapa" |
| 8 | `BirthdayItinerary` | 4 tarjetas de itinerario |
| 9 | `BirthdayRSVP` / `BirthdayPasses` | Confirmación (pública / personalizada) |
| 10 | `BirthdayDresscode` | Código de vestimenta princesa/príncipe |
| 11 | `BirthdayFarewell` | Despedida |

---

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # modo desarrollo
npm run build     # build para producción
npm run preview   # vista previa del build
```

---

## Personalización rápida

Todo lo editable está en **`src/data/birthday.js`**:

```js
export const AUDIO_SRC = "/music/cumpleanos.mp3"; // null para deshabilitar

export const EVENT = {
  name: "Sara Lucía",
  age: 3,
  date: "01 de agosto de 2026",
  time: "2:00 PM",
  godmother: "Denisse",
  parents: "Mitzi & Raul",
  venue: {
    name: "Quinta Rafaela",
    address: "Tabasco 5, Civac, 62529 Tetecolala, Mor.",
    mapsUrl: "https://maps.app.goo.gl/K5TVusAB5vg23CVY6",
  },
  rsvpDeadline: "10 de julio de 2026",
};
```

---

## Música

Colocar el archivo en `public/music/cumpleanos.mp3`. El widget equalizer aparecerá automáticamente en la esquina superior derecha y reproducirá en el primer gesto del usuario.

Para deshabilitar temporalmente:
```js
export const AUDIO_SRC = null;
```

---

## Base de datos (Supabase)

Ver `docs/supabase-schema.sql` para el script completo con RLS.

Sin `.env` el proyecto funciona completamente con datos mock.

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_ADMIN_TOKEN=tu_token_secreto
VITE_SITE_URL=https://tu-dominio.com
VITE_REMINDER_INTERVAL_MINUTES=10080
```

### Agregar invitados

Desde el SQL Editor de Supabase:
```sql
INSERT INTO public.invitados_cumple (nombre, celular, num_invitados)
VALUES ('Nombre Apellido', '+521234567890', 2);
-- Copiar el id generado → link: https://tu-dominio/inv/{id}
```

### Acceder al admin

```
https://tu-dominio/admin?t=TU_ADMIN_TOKEN
```

---

## Control de cambios

Ver `CHANGELOG.md` en la raíz. Cada cambio debe registrarse con fecha y hora (HH:MM obligatorio).

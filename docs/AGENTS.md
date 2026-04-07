# AGENTS.md — Guía para agentes IA

Este archivo describe el contexto, las buenas prácticas y el flujo de trabajo para cualquier agente IA (Claude u otro) que trabaje en este proyecto. Léelo antes de hacer cualquier cambio.

---

## Contexto rápido

```
Proyecto : Cumpleaños Sara Lucía — invitación digital personalizada
Stack    : React 19 + Vite 7 + Framer Motion 11 + Supabase
Rutas    : /  →  BirthdayPage (pública)
           /inv/:id  →  InvitationPage (personalizada por invitado)
           /admin    →  Admin (panel de gestión, requiere ?t=TOKEN)
Datos    : centralizados en src/data/birthday.js
BD       : Supabase tabla "invitados_cumple" (mock si no hay .env)
Paleta   : morado #7c3aed · lila #ddd6fe · rosa #ec4899
```

Ver `docs/PROYECTO.md` para la documentación completa.

---

## Reglas obligatorias

### Antes de modificar cualquier archivo
1. Leer el archivo completo con `Read` antes de editarlo.
2. Revisar `CHANGELOG.md` para entender cambios recientes.
3. Revisar `docs/PROYECTO.md` para entender la arquitectura actual.
4. Si el cambio afecta estilos, leer `src/styles/Birthday.css` y `src/styles/variables.css`.

### Al hacer cualquier cambio
1. Usar `Edit` para modificar archivos existentes (no reescribir con `Write` si no es necesario).
2. Actualizar `CHANGELOG.md` con la entrada correspondiente (formato `YYYY-MM-DD HH:MM`).
3. No agregar dependencias nuevas sin justificación explícita del usuario.
4. No crear archivos extra (helpers, utils, wrappers) para operaciones de un solo uso.
5. No agregar TypeScript, PropTypes ni testing frameworks sin que el usuario lo pida.

### Texto e idioma
- Todo texto visible al usuario (invitados) → **español**
- Variables, funciones, clases CSS, archivos → **inglés**
- Comentarios en código → **inglés**
- CHANGELOG, docs/ → **español**

---

## Patrones del proyecto

### Componente de sección estándar
```jsx
import { motion } from "framer-motion";
import { fadeUp } from "../../data/birthday";

export default function BirthdayNombreSeccion() {
  return (
    <motion.section className="birthday-section nombre-seccion" {...fadeUp}>
      <div className="birthday-section__inner">
        {/* contenido */}
      </div>
    </motion.section>
  );
}
```

### Sección con imagen lateral (layout alternado)
```jsx
<motion.section className="birthday-section nombre-seccion" {...fadeUp}>
  <div className="section-row section-row--left"> {/* o --right */}
    <div className="section-img-ref">
      <img src="/assets/nombre.png" alt="descripción" />
    </div>
    <div className="section-row__content">
      {/* contenido de texto */}
    </div>
  </div>
</motion.section>
```

### Datos del evento
Siempre importar de `src/data/birthday.js`:
```js
import { EVENT, EVENT_DATE, AUDIO_SRC, fadeUp } from "../../data/birthday";
```
Nunca hardcodear nombres, fechas, direcciones en componentes.

### API con mock fallback
```js
import { supabase } from "../lib/supabase";

export async function miFuncion() {
  if (supabase) {
    // lógica real con supabase
    const { data, error } = await supabase.from("invitados_cumple")...
    if (error) throw new Error(error.message);
    return data;
  }
  // mock fallback
  await new Promise((r) => setTimeout(r, 300));
  return mockData;
}
```

### Variables CSS
Siempre usar variables, nunca valores hardcodeados:
```css
/* ✅ correcto */
background: var(--color-purple);
color: var(--color-text);

/* ❌ incorrecto */
background: #7c3aed;
color: #1e1b4b;
```

### Google Calendar
```js
import { openGoogleCalendar } from "../../utils/calendar";

openGoogleCalendar({
  title: EVENT.title,
  date: EVENT_DATE,
  duration: 300,       // minutos
  description: "...",
  location: EVENT.venue.address,
});
```

---

## Cómo agregar una nueva sección

1. Crear `src/components/birthday/BirthdayNuevaNombre.jsx` siguiendo el patrón estándar.
2. Agregar los estilos correspondientes en `src/styles/Birthday.css`.
3. Importar y agregar en `src/pages/BirthdayPage.jsx` Y en `src/pages/InvitationPage.jsx`.
4. Si la sección necesita datos nuevos, agregarlos en `src/data/birthday.js`.
5. Actualizar `CHANGELOG.md`.

---

## Cómo modificar estilos

1. Leer `src/styles/variables.css` — usar las variables existentes.
2. Leer `src/styles/Birthday.css` — entender los selectores actuales antes de agregar nuevos.
3. Escribir estilos mobile-first: base → `@media (min-width: 640px)`.
4. No agregar CSS inline en JSX excepto para valores dinámicos.

---

## Cómo actualizar datos del evento

Solo editar `src/data/birthday.js`. No tocar ningún componente para cambiar datos de contenido.

Campos principales:
- `EVENT_DATE` — fecha y hora real
- `EVENT.name` — nombre de la festejada
- `EVENT.age` — edad que cumple
- `EVENT.parents` — nombres reales de los papás
- `EVENT.godmother` — nombre real de la madrina
- `EVENT.venue.name/address/mapsUrl` — lugar del evento
- `EVENT.rsvpDeadline` — fecha límite para confirmar
- `AUDIO_SRC` — `"/music/cumpleanos.mp3"` o `null` para deshabilitar

---

## Cómo agregar imágenes reales

Colocar el archivo en `public/assets/nombre.png` (máx. 500KB). Los componentes ya apuntan a las rutas correctas. Si la imagen aún no existe, el navegador mostrará el espacio en blanco; no hay placeholder de emoji activo.

Ver tabla de imágenes en `docs/PROYECTO.md`.

---

## Sistema de invitaciones personalizadas

### Flujo completo
1. Insertar invitado en Supabase — el `id` se genera automáticamente.
2. Copiar el `id` → link: `https://dominio/inv/{id}`.
3. Admin abre `/admin?t=TOKEN` → botón "Enviar invitación" abre WhatsApp con mensaje preescrito.
4. Al abrirse el link, `InvitationPage` hace `getGuest(id)` y muestra la invitación personalizada.
5. El invitado confirma → `confirmarAsistencia(id, numPersonas)` actualiza Supabase.

### Campos importantes en `invitados_cumple`
- `invitacion_enviada` — se marca al enviar desde admin por WhatsApp
- `invitacion_leida` — se marca automáticamente al abrir `/inv/:id` por primera vez
- `recordatorios_enviados` — se incrementa con cada recordatorio (máx 3)
- `ultimo_recordatorio` — cooldown entre recordatorios
- `auto_confirmado` — se activa cuando el admin usa "Confirmar por admin" (registra todos los pases)

### Estados en BirthdayPasses (prioridad)
1. `no_asiste` o recién rechazó → 💜 mensaje de despedida
2. `confirmado && auto_confirmado` (admin) → 👑 "confirmado por los organizadores"
3. `confirmado && !auto_confirmado` o recién confirmó → ✓ "¡Asistencia confirmada!"
4. Plazo vencido (`RSVP_DEADLINE`) sin respuesta → 🎂 "El plazo ha cerrado"
5. Plazo abierto → flujo normal Sí / No

---

## Supabase — tabla invitados_cumple

Ver `docs/supabase-schema.sql` para el script completo con RLS.

RLS configurado:
- `anon` puede SELECT y UPDATE (confirmar asistencia)
- INSERT y DELETE bloqueados para anon — solo service_role (SQL directo o backend)

---

## Qué NO hacer

- No usar `sessionStorage`/`localStorage` para guardar el token de admin (ya no se usa).
- No agregar `useState` global ni Context API sin necesidad.
- No instalar librerías de íconos (usar emojis).
- No reescribir archivos completos con `Write` si solo necesitas cambiar una parte.
- No omitir la entrada de `CHANGELOG.md` después de cualquier cambio.
- No hardcodear la URL de Supabase ni la API key en código.
- No commitear `.env`.
- No modificar solo `BirthdayPage.jsx` cuando agregas una sección — también actualizar `InvitationPage.jsx`.

---

## CHANGELOG — formato exacto

```markdown
### YYYY-MM-DD HH:MM — [Resumen del cambio]
- **Quién**: Claude / nombre del dev
- **Qué**: descripción breve en español
- **Archivos**: lista de archivos modificados
```

Agregar siempre al tope de la sección `## Registro` en `CHANGELOG.md`.

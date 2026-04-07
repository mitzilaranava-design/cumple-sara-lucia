# Coding Standards — Cumpleaños Sara Lucía

Reglas mínimas de buenas prácticas para este proyecto.
Todo agente o desarrollador debe seguirlas antes de escribir o modificar código.

---

## 1. Reglas de idioma

| Qué | Idioma | Ejemplos |
|---|---|---|
| Nombres de variables | Inglés | `eventDate`, `isLoading`, `handleConfirm` |
| Nombres de funciones | Inglés | `confirmarAsistencia`, `openGoogleCalendar`, `handlePlay` |
| Nombres de componentes | Inglés | `BirthdayRSVP`, `BirthdayCover`, `Countdown` |
| Nombres de archivos | Inglés | `birthday.js`, `BirthdayCover.jsx`, `rsvp.js` |
| Comentarios en código | Inglés | `// Load event data on mount` |
| Nombres de clases CSS | Inglés | `.birthday-section`, `.rsvp-input`, `.countdown__box` |
| **Texto visible al usuario** | **Español** | `"Sí Asistiré"`, `"¡Están invitados!"`, `"Abrir Mapa"` |
| Entradas de CHANGELOG | Español | Historial legible para todos |
| Documentación en docs/ | Español | Decisiones legibles para todos |

---

## 2. Estructura de archivos

```
src/
  api/              ← llamadas a Supabase + fallback mock (un archivo por dominio)
  components/
    birthday/       ← un JSX por sección: Birthday*.jsx
  pages/            ← páginas completas (BirthdayPage.jsx)
  styles/           ← un CSS por dominio; variables.css es global
  data/             ← datos estáticos del evento (birthday.js)
  lib/              ← cliente Supabase (supabase.js)
  utils/            ← funciones puras (calendar.js)
docs/               ← documentación del proyecto
public/
  music/            ← archivos de audio
  assets/           ← imágenes estáticas
```

---

## 3. Reglas de CSS

- Siempre usar variables CSS de `variables.css`. Nunca hardcodear colores.
- Mobile-first: estilos base para móvil, luego `@media (min-width: Xpx)` para pantallas grandes.
- Breakpoints mínimos: `360px` (Galaxy / iPhone SE), `600px` (tablet), `900px` (desktop).
- Touch targets: mínimo `44×44px` para todos los elementos interactivos.
- `Birthday.css` es exclusivo de la invitación. `index.css` es para reset y globales. No deben cruzarse.

---

## 4. Patrón Supabase / API

- Cada archivo en `src/api/` exporta funciones async y maneja `supabase === null` con fallback mock.
- El mock debe simular delay realista: `setTimeout` de 200–800ms.
- Nunca exponer credenciales en código cliente — solo `VITE_*` env vars vía `import.meta.env`.
- Nunca mostrar mensajes de error internos al usuario — capturar y mostrar mensaje amigable en español.

---

## 5. Reglas de componentes

- Los componentes de sección viven en `src/components/birthday/` y se llaman `Birthday*.jsx`.
- Cada sección es una `<motion.section>` con `className="birthday-section [nombre-seccion]"` y usa `{...fadeUp}`.
- Sin PropTypes ni TypeScript (proyecto pequeño).
- Sin barrel files — importar directamente desde el archivo del componente.
- Los datos del evento siempre vienen de `src/data/birthday.js`. Nunca hardcodear en componentes.

---

## 6. Variables de entorno

| Variable | Propósito |
|---|---|
| `VITE_SUPABASE_URL` | URL del proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave anon de Supabase |

- Siempre actualizar `.env.example` al agregar una variable nueva.
- Nunca commitear `.env`.

---

## 7. Regla de CHANGELOG

Cada cambio debe tener una entrada en `CHANGELOG.md` (raíz) con este formato:
```
### YYYY-MM-DD HH:MM — [Resumen]
- **Quién**: nombre o iniciales
- **Qué**: descripción breve
- **Archivos**: archivos modificados
```
- **HH:MM es obligatorio** — determina quién subió primero cuando dos personas trabajan el mismo día.
- Agregar entradas nuevas al tope de la sección `## Registro`.

---

## 8. Mock / modo offline

- Sin `.env`: la app corre completamente con datos mock — sin errores, sin pantallas en blanco.
- Las funciones mock deben simular delay realista (`setTimeout` 200–800ms).
- Nunca mostrar mensajes de error técnicos a los invitados — mostrar siempre un mensaje amigable en español.

---

## 9. Imágenes

- Las imágenes estáticas van en `public/assets/`.
- Mientras no hay imagen real, usar un `<div className="img-placeholder">` con un emoji representativo.
- Cuando se agregue imagen real, reemplazar el placeholder con `<img src="/assets/nombre.jpg" alt="descripción" />`.
- Nunca subir imágenes al repositorio si superan 500KB sin comprimir primero.

---

## 10. Accesibilidad mínima

- Todos los botones deben tener texto descriptivo o `aria-label`.
- Contraste mínimo de texto sobre fondos de color: verificar que el texto sea legible.
- Inputs deben tener `placeholder` descriptivo.

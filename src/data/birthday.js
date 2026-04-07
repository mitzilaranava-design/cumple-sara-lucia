// ── Audio ─────────────────────────────────────────────────────
// To enable music, change null to the path: "/music/birthday.mp3"
export const AUDIO_SRC = "/music/cumpleanos.mp3";

// ── Event date ─────────────────────────────────────────────────
export const EVENT_DATE = new Date("2026-08-01T14:00:00");

// ── RSVP deadline ──────────────────────────────────────────────
// After this date the confirmation section locks (read-only)
export const RSVP_DEADLINE = new Date("2026-07-15T23:59:59");

// ── Event data ─────────────────────────────────────────────────
export const EVENT = {
  name: "Sara Lucía",
  age: 3,
  title: "¡Cumpleaños de Sara Lucía!",
  date: "01 de agosto de 2026",
  time: "2:00 PM",

  godmother: "Denisse",
  parents: "Mitzi & Raul",

  church: {
    name: "Parroquia San José Obrero",
    time: "11:00 AM",
    mapsUrl: "https://maps.app.goo.gl/tx78PGb9CDmNT25v5",
  },

  venue: {
    name: "Quinta Rafaela",
    address: "Tabasco 5, Civac, 62529 Tetecolala, Mor.",
    mapsUrl: "https://maps.app.goo.gl/K5TVusAB5vg23CVY6",
  },

  rsvpDeadline: "10 de agosto de 2025",

  schedule: [
    { time: "11:00 AM", event: "Ceremonia de Presentación", icon: "⛪" },
    { time: "2:00 PM",  event: "Recepción de invitados", icon: "🎉" },
    { time: "3:30 PM",  event: "Comida",                 icon: "🍽️" },
    { time: "5:00 PM",  event: "Fiesta",                 icon: "🎵" },
    { time: "7:00 PM",  event: "Piñata",                 icon: "🎁" },
    { time: "7:30 PM",  event: "Pastel",                 icon: "🎂" },
  ],
};

// ── Shared animation preset ───────────────────────────────────
export const fadeUp = {
  initial:     { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, amount: 0.15 },
  transition:  { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
};

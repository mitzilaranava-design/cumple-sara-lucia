import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  getAllGuests,
  marcarInvitacionEnviada,
  marcarRecordatorio,
  autoConfirmar,
  crearInvitado,
  editarInvitado,
  eliminarInvitado,
  marcarNoAsiste,
} from "../api/guests";
import { EVENT } from "../data/birthday";
import TabDetalles from "../components/admin/TabDetalles";

const VALID_ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN;
const SITE_URL = import.meta.env.VITE_SITE_URL ?? "http://localhost:5173";
const INTERVAL_MS =
  Number(import.meta.env.VITE_REMINDER_INTERVAL_MINUTES ?? 10080) * 60 * 1000;

// ── CSV export ─────────────────────────────────────────────────────────────

function exportarCSV(invitados) {
  const headers = [
    "Nombre",
    "Teléfono",
    "Pases",
    "Confirmados",
    "Estatus",
    "Inv. enviada",
    "Inv. leída",
    "Recordatorios enviados",
    "Último recordatorio",
    "Link de invitación",
  ];

  const cell = (v) => {
    const s = String(v ?? "");
    return /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const estatus = (i) => {
    if (i.no_asiste)       return "No asiste";
    if (i.auto_confirmado) return "Auto-confirmado";
    if (i.confirmado)      return "Confirmado";
    return "Pendiente";
  };

  const rows = invitados.map((i) => [
    i.nombre,
    i.celular ?? "",
    i.num_invitados,
    i.num_confirmados ?? 0,
    estatus(i),
    i.invitacion_enviada ? "Sí" : "No",
    i.invitacion_leida   ? "Sí" : "No",
    i.recordatorios_enviados ?? 0,
    i.ultimo_recordatorio
      ? new Date(i.ultimo_recordatorio).toLocaleString("es-MX")
      : "",
    `${SITE_URL}/inv/${i.id}`,
  ]);

  const csv = [headers, ...rows].map((r) => r.map(cell).join(",")).join("\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement("a"), {
    href:     url,
    download: `invitados-${new Date().toISOString().slice(0, 10)}.csv`,
  });
  a.click();
  URL.revokeObjectURL(url);
}

// ── Helpers ────────────────────────────────────────────────────────────────

function puedeEnviarRecordatorio(inv) {
  if (inv.confirmado || inv.no_asiste) return false;
  if (!inv.invitacion_enviada) return false; // primero hay que enviar la invitación
  if ((inv.recordatorios_enviados ?? 0) >= 3) return false;
  if (!inv.ultimo_recordatorio) return true;
  return Date.now() - new Date(inv.ultimo_recordatorio).getTime() >= INTERVAL_MS;
}

function tiempoHastaProximo(inv) {
  if (!inv.ultimo_recordatorio || puedeEnviarRecordatorio(inv)) return "Disponible ahora";
  const ms = INTERVAL_MS - (Date.now() - new Date(inv.ultimo_recordatorio).getTime());
  const mins = Math.ceil(ms / 60000);
  if (mins < 60) return `Disponible en ${mins} min`;
  const hrs = Math.ceil(mins / 60);
  if (hrs < 24) return `Disponible en ${hrs} h`;
  const days = Math.ceil(hrs / 24);
  return `Disponible en ${days} día${days !== 1 ? "s" : ""}`;
}

function buildInvitacionLink(inv) {
  const celular = (inv.celular ?? "").replace(/[\s+\-()]/g, "");
  const link = `${SITE_URL}/inv/${inv.id}`;
  const msg = `Hola ${inv.nombre} 🎉 Mitzi y Raúl tienen el placer de invitarte a celebrar el ${EVENT.age}er cumpleaños de ${EVENT.name} el ${EVENT.date}. ¡Esperamos contar con tu presencia! Confirma tu asistencia aquí: ${link}`;
  return `https://wa.me/${celular}?text=${encodeURIComponent(msg)}`;
}

function buildRecordatorioLink(inv) {
  const celular = (inv.celular ?? "").replace(/[\s+\-()]/g, "");
  const link = `${SITE_URL}/inv/${inv.id}`;
  const msg = `Hola ${inv.nombre} 🎂 ¡El cumpleaños de ${EVENT.name} está muy cerca! Aún no has confirmado tu asistencia para el ${EVENT.date}. ¡Nos encantaría saber si puedes venir! Confirma aquí: ${link}`;
  return `https://wa.me/${celular}?text=${encodeURIComponent(msg)}`;
}

// ── Sub-components ─────────────────────────────────────────────────────────

const labelStyle = {
  fontFamily: "Poppins, sans-serif",
  fontSize: 13,
  color: "#555",
  display: "flex",
  flexDirection: "column",
  gap: 4,
};

const inputStyle = {
  padding: "10px 12px",
  fontFamily: "Poppins, sans-serif",
  fontSize: 14,
  color: "#222",
  border: "1px solid #e9d5ff",
  borderRadius: 8,
  outline: "none",
  minHeight: 44,
  boxSizing: "border-box",
  width: "100%",
};

function ModalInvitado({ inicial, onGuardar, onCerrar }) {
  const [form, setForm] = useState({
    nombre:        inicial?.nombre        ?? "",
    celular:       inicial?.celular       ?? "",
    num_invitados: inicial?.num_invitados ?? 1,
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) return;
    setSaving(true);
    setError(null);
    try {
      await onGuardar({ ...form, num_invitados: Number(form.num_invitados) });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ background: "#fff", borderRadius: 16, padding: 28, width: "100%", maxWidth: 400, boxShadow: "0 24px 64px rgba(59,7,100,0.18)" }}
      >
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#3b0764", margin: "0 0 20px" }}>
          {inicial?.id ? "Editar invitado" : "Nuevo invitado"}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <label style={labelStyle}>
            Nombre *
            <input required value={form.nombre} onChange={set("nombre")} style={inputStyle} placeholder="Ej. Juan Pérez" autoFocus />
          </label>
          <label style={labelStyle}>
            Celular (con código de país)
            <input type="tel" value={form.celular} onChange={set("celular")} style={inputStyle} placeholder="+52..." />
          </label>
          <label style={labelStyle}>
            Número de pases *
            <input required type="number" min={1} max={30} value={form.num_invitados} onChange={set("num_invitados")} style={inputStyle} />
          </label>
          {error && (
            <p style={{ color: "#e53e3e", fontFamily: "Poppins, sans-serif", fontSize: 13, margin: 0 }}>{error}</p>
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
            <button type="button" onClick={onCerrar} disabled={saving} style={btnStyle(saving, "#9ca3af")}>
              Cancelar
            </button>
            <button type="submit" disabled={saving} style={{ ...btnStyle(saving, "#7c3aed"), flex: 1 }}>
              {saving ? "Guardando..." : inicial?.id ? "Guardar cambios" : "Crear invitado"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function StatusPill({ inv }) {
  if (inv.no_asiste)       return <span style={pill("#9ca3af")}>No asiste</span>;
  if (inv.auto_confirmado) return <span style={pill("#6b7280")}>Auto-confirmado</span>;
  if (inv.confirmado)      return <span style={pill("#16a34a")}>Confirmado ✓</span>;
  return <span style={pill("#7c3aed")}>Pendiente</span>;
}

function pill(bg) {
  return {
    background: bg,
    color: "#fff",
    padding: "2px 10px",
    borderRadius: 99,
    fontSize: 12,
    fontFamily: "Poppins, sans-serif",
    fontWeight: 500,
    whiteSpace: "nowrap",
  };
}

function btnStyle(disabled, color) {
  return {
    background: disabled ? "#e5e7eb" : color,
    color: disabled ? "#9ca3af" : "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 16px",
    minHeight: 44,
    fontFamily: "Poppins, sans-serif",
    fontSize: 13,
    fontWeight: 500,
    cursor: disabled ? "default" : "pointer",
    transition: "background 0.2s",
    whiteSpace: "nowrap",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };
}

function CardInvitado({ inv, onInvitacion, onRecordatorio, onAutoConfirmar, onNoAsiste, onEditar, onEliminar }) {
  const [loading,             setLoading]             = useState(false);
  const [confirmandoEliminar, setConfirmandoEliminar] = useState(false);

  const handleInvitacion = async () => {
    setLoading(true);
    window.open(buildInvitacionLink(inv), "_blank", "noopener");
    try {
      await marcarInvitacionEnviada(inv.id);
      onInvitacion(inv.id);
    } finally {
      setLoading(false);
    }
  };

  const handleRecordatorio = async () => {
    setLoading(true);
    window.open(buildRecordatorioLink(inv), "_blank", "noopener");
    try {
      await marcarRecordatorio(inv.id);
      onRecordatorio(inv.id);
    } finally {
      setLoading(false);
    }
  };

  const handleAutoConfirmar = async () => {
    setLoading(true);
    try {
      await autoConfirmar(inv.id);
      onAutoConfirmar(inv.id);
    } finally {
      setLoading(false);
    }
  };

  const handleNoAsiste = async () => {
    setLoading(true);
    try {
      await marcarNoAsiste(inv.id);
      onNoAsiste(inv.id);
    } finally {
      setLoading(false);
    }
  };

  const invEnviada   = inv.invitacion_enviada ?? false;
  const invLeida     = inv.invitacion_leida   ?? false;
  const recordatorios = inv.recordatorios_enviados ?? 0;
  const puedeRec     = puedeEnviarRecordatorio(inv);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: "#fff",
        border: "1px solid #e9d5ff",
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {/* Nombre + estado */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <p style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 17, color: "#222", fontWeight: 600 }}>
            {inv.nombre}
          </p>
          <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#888", marginTop: 2 }}>
            {inv.celular ?? "Sin celular"} · Pases: {inv.num_invitados}
            {inv.confirmado && ` · Confirman: ${inv.num_confirmados}`}
          </p>
        </div>
        <StatusPill inv={inv} />
      </div>

      {/* Invitación + leído */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, borderTop: "1px solid #f3e8ff", paddingTop: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 12, color: invEnviada ? "#16a34a" : "#999" }}>
            Invitación: {invEnviada ? "Enviada ✓" : "Pendiente"}
          </p>
          {invEnviada && (
            <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 12, color: invLeida ? "#0ea5e9" : "#bbb" }}>
              Leída: {invLeida ? "Sí ✓" : "No"}
            </p>
          )}
        </div>
        <button
          onClick={handleInvitacion}
          disabled={invEnviada || loading}
          style={btnStyle(invEnviada || loading, "#7c3aed")}
        >
          {loading ? "..." : invEnviada ? "Ya enviada" : "Enviar invitación"}
        </button>
      </div>

      {/* Recordatorios + confirmar/no asistirá por admin */}
      {!inv.confirmado && !inv.no_asiste && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, borderTop: "1px solid #f3e8ff", paddingTop: 8 }}>
          {invEnviada ? (
            <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#999" }}>
              Recordatorios: {recordatorios}/3 · {tiempoHastaProximo(inv)}
            </p>
          ) : (
            <span />
          )}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {invEnviada && (
              <button
                onClick={handleRecordatorio}
                disabled={!puedeRec || loading}
                style={btnStyle(!puedeRec || loading, "#a855f7")}
              >
                {loading ? "..." : "Enviar recordatorio"}
              </button>
            )}
            <button
              onClick={handleAutoConfirmar}
              disabled={loading}
              style={btnStyle(loading, "#6b7280")}
            >
              {loading ? "..." : "Confirmar por admin"}
            </button>
            <button
              onClick={handleNoAsiste}
              disabled={loading}
              style={btnStyle(loading, "#f97316")}
            >
              {loading ? "..." : "No asistirá"}
            </button>
          </div>
        </div>
      )}

      {/* Editar / Eliminar */}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8, borderTop: "1px solid #f3e8ff", paddingTop: 8, flexWrap: "wrap" }}>
        {confirmandoEliminar ? (
          <>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#ef4444", marginRight: 4 }}>¿Eliminar?</span>
            <button
              onClick={async () => { setLoading(true); await onEliminar(inv.id); }}
              disabled={loading}
              style={btnStyle(loading, "#ef4444")}
            >
              {loading ? "..." : "Sí, eliminar"}
            </button>
            <button
              onClick={() => setConfirmandoEliminar(false)}
              disabled={loading}
              style={btnStyle(loading, "#9ca3af")}
            >
              Cancelar
            </button>
          </>
        ) : (
          <>
            <button onClick={() => onEditar(inv)} disabled={loading} style={btnStyle(loading, "#6366f1")}>
              Editar
            </button>
            <button onClick={() => setConfirmandoEliminar(true)} disabled={loading} style={btnStyle(loading, "#ef4444")}>
              Eliminar
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

// ── Main Admin page ────────────────────────────────────────────────────────

export default function Admin() {
  const [searchParams] = useSearchParams();
  const [authorized, setAuthorized] = useState(false);
  const [invitados, setInvitados]   = useState([]);
  const [loading,   setLoading]     = useState(true);
  const [error,     setError]       = useState(null);
  const [pagina,    setPagina]      = useState(1);
  const [busqueda,  setBusqueda]    = useState("");
  const [modal,     setModal]       = useState(null); // null=cerrado | {}=nuevo | inv=editar
  const [pestana,   setPestana]     = useState("invitados");

  useEffect(() => {
    const tokenUrl = searchParams.get("t");
    if (tokenUrl === VALID_ADMIN_TOKEN) {
      setAuthorized(true);
    }
  }, [searchParams]);

  const cargar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllGuests();
      setInvitados(data ?? []);
      setPagina(1);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authorized) cargar();
  }, [authorized, cargar]);

  const handleInvitacion = (id) => {
    setInvitados((prev) =>
      prev.map((inv) => inv.id === id ? { ...inv, invitacion_enviada: true } : inv)
    );
  };

  const handleRecordatorio = (id) => {
    setInvitados((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? {
              ...inv,
              recordatorios_enviados: (inv.recordatorios_enviados ?? 0) + 1,
              ultimo_recordatorio: new Date().toISOString(),
            }
          : inv
      )
    );
  };

  const handleAutoConfirmar = (id) => {
    setInvitados((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? { ...inv, confirmado: true, auto_confirmado: true, num_confirmados: inv.num_invitados }
          : inv
      )
    );
  };

  const handleNoAsiste = (id) => {
    setInvitados((prev) =>
      prev.map((inv) => inv.id === id ? { ...inv, no_asiste: true } : inv)
    );
  };

  const handleGuardar = async (datos) => {
    if (modal?.id) {
      const updated = await editarInvitado(modal.id, datos);
      setInvitados((prev) => prev.map((i) => i.id === modal.id ? { ...i, ...updated } : i));
    } else {
      const nuevo = await crearInvitado(datos);
      setInvitados((prev) => [...prev, nuevo].sort((a, b) => a.nombre.localeCompare(b.nombre, "es")));
    }
    setModal(null);
  };

  const handleEliminar = async (id) => {
    await eliminarInvitado(id);
    setInvitados((prev) => prev.filter((i) => i.id !== id));
  };

  if (!authorized) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#faf5ff" }}>
        <p style={{ color: "#7c3aed", fontFamily: "Poppins, sans-serif" }}>Acceso no autorizado. 💜</p>
      </div>
    );
  }

  const POR_PAGINA = 7;
  const query          = busqueda.trim().toLowerCase();
  const filtrados      = query
    ? invitados.filter((i) => i.nombre.toLowerCase().includes(query) || (i.celular ?? "").includes(query))
    : invitados;
  const totalPaginas   = Math.ceil(filtrados.length / POR_PAGINA);
  const invitadosPag   = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const total              = invitados.length;
  const confirmados        = invitados.filter((i) => i.confirmado && !i.auto_confirmado && !i.no_asiste).length;
  const noAsisten          = invitados.filter((i) => i.no_asiste).length;
  const autoConf           = invitados.filter((i) => i.auto_confirmado).length;
  const pendientes         = invitados.filter((i) => !i.confirmado && !i.no_asiste).length;
  const enviadas           = invitados.filter((i) => i.invitacion_enviada).length;
  const leidas             = invitados.filter((i) => i.invitacion_leida).length;
  const totalPersonas      = invitados.reduce((s, i) => s + (i.num_confirmados ?? 0), 0);
  const personasNoAsisten  = invitados.filter((i) => i.no_asiste).reduce((s, i) => s + (i.num_invitados ?? 0), 0);
  const personasPendientes = invitados.filter((i) => !i.confirmado && !i.no_asiste).reduce((s, i) => s + (i.num_invitados ?? 0), 0);

  return (
    <div style={{ minHeight: "100vh", background: "#faf5ff", padding: "32px 16px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: 32 }}
        >
          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, letterSpacing: 3, color: "#a855f7", textTransform: "uppercase", margin: 0 }}>
            Panel de administración
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#3b0764", margin: "6px 0 0" }}>
            Cumpleaños de {EVENT.name} 👑
          </h1>
          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#888", margin: "4px 0 0" }}>
            {EVENT.date} · {EVENT.time}
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "2px solid #e9d5ff", marginBottom: 24 }}>
          {[["invitados", "👥 Invitados"], ["detalles", "📋 Detalles"]].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setPestana(id)}
              style={{
                background: "none",
                border: "none",
                borderBottom: pestana === id ? "3px solid #7c3aed" : "3px solid transparent",
                marginBottom: -2,
                padding: "10px 18px",
                fontFamily: "Poppins, sans-serif",
                fontSize: 14,
                fontWeight: pestana === id ? 600 : 400,
                color: pestana === id ? "#7c3aed" : "#888",
                cursor: "pointer",
                transition: "color 0.15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {pestana === "invitados" && (<>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="admin-stats"
        >
          {[
            { label: "Total",         value: total,             color: "#3b0764" },
            { label: "Enviadas",      value: enviadas,          color: "#7c3aed" },
            { label: "Leídas",        value: leidas,            color: "#0ea5e9" },
            { label: "Confirmados",   value: confirmados,       color: "#16a34a" },
            { label: "No asisten",    value: noAsisten,         color: "#9ca3af" },
            { label: "Pendientes",    value: pendientes,        color: "#a855f7" },
            { label: "Auto-conf.",    value: autoConf,          color: "#6b7280" },
            { label: "Pers. van",     value: totalPersonas,      color: "#e879f9" },
            { label: "Pers. no van",  value: personasNoAsisten,  color: "#f87171" },
            { label: "Pers. pend.",   value: personasPendientes, color: "#a855f7" },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background: "#fff", border: "1px solid #e9d5ff", borderRadius: 10, padding: "12px 6px", textAlign: "center" }}>
              <p style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 22, color, fontWeight: 700 }}>{value}</p>
              <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 9, color: "#999", marginTop: 2 }}>{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Búsqueda */}
        <div style={{ margin: "20px 0 12px", position: "relative" }}>
          <input
            type="text"
            placeholder="Buscar por nombre o celular..."
            value={busqueda}
            onChange={(e) => { setBusqueda(e.target.value); setPagina(1); }}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "12px 40px 12px 16px",
              fontFamily: "Poppins, sans-serif",
              fontSize: 14,
              color: "#222",
              background: "#fff",
              border: "1px solid #e9d5ff",
              borderRadius: 10,
              outline: "none",
              minHeight: 44,
            }}
          />
          {busqueda && (
            <button
              onClick={() => { setBusqueda(""); setPagina(1); }}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#aaa", fontSize: 18, lineHeight: 1, padding: 4 }}
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>
        {busqueda && (
          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#999", margin: "0 0 12px" }}>
            {filtrados.length} resultado{filtrados.length !== 1 ? "s" : ""} para &ldquo;{busqueda}&rdquo;
          </p>
        )}

        {/* Acciones de lista */}
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          <button onClick={() => setModal({})} style={btnStyle(false, "#7c3aed")}>
            + Nuevo invitado
          </button>
          <button
            onClick={() => exportarCSV(invitados)}
            disabled={invitados.length === 0}
            style={btnStyle(invitados.length === 0, "#16a34a")}
          >
            Exportar Excel
          </button>
        </div>

        {/* Lista */}
        {loading && (
          <p style={{ textAlign: "center", fontFamily: "Poppins, sans-serif", color: "#aaa", fontSize: 14 }}>
            Cargando...
          </p>
        )}
        {error && (
          <p style={{ textAlign: "center", fontFamily: "Poppins, sans-serif", color: "#e53e3e", fontSize: 14 }}>
            Error: {error}
          </p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <AnimatePresence>
            {invitadosPag.map((inv) => (
              <CardInvitado
                key={inv.id}
                inv={inv}
                onInvitacion={handleInvitacion}
                onRecordatorio={handleRecordatorio}
                onAutoConfirmar={handleAutoConfirmar}
                onNoAsiste={handleNoAsiste}
                onEditar={(i) => setModal(i)}
                onEliminar={handleEliminar}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Paginador */}
        {totalPaginas > 1 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 20 }}>
            <button
              onClick={() => setPagina((p) => Math.max(1, p - 1))}
              disabled={pagina === 1}
              style={btnStyle(pagina === 1, "#7c3aed")}
            >
              ← Anterior
            </button>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#555" }}>
              {pagina} / {totalPaginas}
            </span>
            <button
              onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
              disabled={pagina === totalPaginas}
              style={btnStyle(pagina === totalPaginas, "#7c3aed")}
            >
              Siguiente →
            </button>
          </div>
        )}

        {/* Refresh */}
        {!loading && (
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button onClick={cargar} style={btnStyle(false, "#7c3aed")}>
              Actualizar lista
            </button>
          </div>
        )}

        <p style={{ textAlign: "center", fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#ccc", marginTop: 32 }}>
          Intervalo de recordatorio: {import.meta.env.VITE_REMINDER_INTERVAL_MINUTES ?? 10080} min
        </p>

        </>)}

        {pestana === "detalles" && <TabDetalles invitados={invitados} />}

      </div>

      {/* Modal crear/editar */}
      <AnimatePresence>
        {modal !== null && (
          <ModalInvitado
            key="modal"
            inicial={modal}
            onGuardar={handleGuardar}
            onCerrar={() => setModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

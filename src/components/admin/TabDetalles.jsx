import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getAllPases, guardarGrupo } from "../../api/pases";

const TIPOS = [
  { value: "adulto_hombre", label: "Adulto ♂" },
  { value: "adulto_mujer",  label: "Adulta ♀"  },
  { value: "nino",          label: "Niño"       },
  { value: "nina",          label: "Niña"       },
];

const TIPO_ICON = {
  adulto_hombre: "👨",
  adulto_mujer:  "👩",
  nino:          "👦",
  nina:          "👧",
};

function btn(disabled, color) {
  return {
    background: disabled ? "#e5e7eb" : color,
    color: disabled ? "#9ca3af" : "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 14px",
    minHeight: 38,
    fontFamily: "Poppins, sans-serif",
    fontSize: 13,
    fontWeight: 500,
    cursor: disabled ? "default" : "pointer",
    whiteSpace: "nowrap",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };
}

// ── Modal edición de grupo ────────────────────────────────────────────────

function ModalGrupo({ invitado, personasIniciales, vehiculosIniciales, onGuardar, onCerrar }) {
  const [personas, setPersonas] = useState(
    personasIniciales.length > 0
      ? personasIniciales.map((p) => ({ ...p }))
      : [{ nombre: invitado.nombre, tipo: "adulto_hombre" }]
  );
  const [vehiculos, setVehiculos] = useState(vehiculosIniciales ?? 0);
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState(null);

  const add    = () => setPersonas((p) => [...p, { nombre: "", tipo: "adulto_mujer" }]);
  const remove = (i) => setPersonas((p) => p.filter((_, idx) => idx !== i));
  const set    = (i, key, val) =>
    setPersonas((p) => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validas = personas.filter((p) => p.nombre.trim());
    setSaving(true);
    setError(null);
    try {
      await onGuardar(invitado.id, { vehiculos: Number(vehiculos), personas: validas });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 16, overflowY: "auto" }}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ background: "#fff", borderRadius: 16, padding: 24, width: "100%", maxWidth: 500, boxShadow: "0 24px 64px rgba(59,7,100,0.18)", margin: "32px 0" }}
      >
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#3b0764", margin: "0 0 4px" }}>
          Grupo de {invitado.nombre}
        </h2>
        <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#888", margin: "0 0 18px" }}>
          {invitado.confirmado
            ? <>Confirmados: <strong>{invitado.num_confirmados}</strong> · Asignados: {invitado.num_invitados}</>
            : <>Pases asignados: <strong>{invitado.num_invitados}</strong> · Pendiente de confirmar</>
          }
        </p>

        <form onSubmit={handleSubmit}>
          {/* Vehículos */}
          <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#555" }}>
            🚗 Vehículos que traen:
            <input
              type="number"
              min={0}
              max={10}
              value={vehiculos}
              onChange={(e) => setVehiculos(e.target.value)}
              style={{ width: 60, padding: "6px 10px", fontFamily: "Poppins, sans-serif", fontSize: 14, border: "1px solid #e9d5ff", borderRadius: 6, outline: "none" }}
            />
          </label>

          {/* Personas */}
          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#555", fontWeight: 500, margin: "0 0 8px" }}>
            Personas del grupo:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: "45vh", overflowY: "auto", marginBottom: 10 }}>
            {personas.map((p, i) => (
              <div
                key={i}
                style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 6, alignItems: "center", padding: "8px 10px", background: "#faf5ff", borderRadius: 8 }}
              >
                <input
                  value={p.nombre}
                  onChange={(e) => set(i, "nombre", e.target.value)}
                  placeholder="Nombre"
                  style={{ padding: "6px 10px", fontFamily: "Poppins, sans-serif", fontSize: 13, border: "1px solid #e9d5ff", borderRadius: 6, outline: "none", minWidth: 0 }}
                />
                <select
                  value={p.tipo}
                  onChange={(e) => set(i, "tipo", e.target.value)}
                  style={{ padding: "6px 8px", fontFamily: "Poppins, sans-serif", fontSize: 12, border: "1px solid #e9d5ff", borderRadius: 6, background: "#fff", cursor: "pointer" }}
                >
                  {TIPOS.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#f87171", fontSize: 16, padding: 4, lineHeight: 1 }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button type="button" onClick={add} style={{ ...btn(false, "#a855f7"), width: "100%", marginBottom: 14 }}>
            + Agregar persona
          </button>

          {error && (
            <p style={{ color: "#e53e3e", fontFamily: "Poppins, sans-serif", fontSize: 13, margin: "0 0 10px" }}>{error}</p>
          )}

          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" onClick={onCerrar} disabled={saving} style={btn(saving, "#9ca3af")}>
              Cancelar
            </button>
            <button type="submit" disabled={saving} style={{ ...btn(saving, "#7c3aed"), flex: 1 }}>
              {saving ? "Guardando..." : "Guardar grupo"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ── Card de cada invitado ─────────────────────────────────────────────────

function StatusPill({ inv }) {
  const pill = (bg, label) => (
    <span style={{ background: bg, color: "#fff", padding: "2px 10px", borderRadius: 99, fontSize: 12, fontFamily: "Poppins, sans-serif", fontWeight: 500, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
  if (inv.no_asiste)       return pill("#9ca3af", "No asiste");
  if (inv.auto_confirmado) return pill("#6b7280", "Auto-confirmado");
  if (inv.confirmado)      return pill("#16a34a", "Confirmado ✓");
  return pill("#7c3aed", "Pendiente");
}

function CardDetalle({ inv, pases, vehiculos, onEditar }) {
  const h = pases.filter((p) => p.tipo === "adulto_hombre").length;
  const m = pases.filter((p) => p.tipo === "adulto_mujer").length;
  const b = pases.filter((p) => p.tipo === "nino").length;
  const g = pases.filter((p) => p.tipo === "nina").length;
  const tieneDetalle = pases.length > 0;

  const pasesRef   = inv.confirmado ? (inv.num_confirmados ?? inv.num_invitados) : inv.num_invitados;
  const excede     = tieneDetalle && pases.length > pasesRef;

  return (
    <div style={{ background: "#fff", border: `1px solid ${excede ? "#fca5a5" : "#e9d5ff"}`, borderRadius: 12, padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <p style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#222", fontWeight: 600 }}>
              {inv.nombre}
            </p>
            <StatusPill inv={inv} />
          </div>
          <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#888", marginTop: 4 }}>
            {tieneDetalle
              ? `${h + m} adultos · ${b + g} menores · ${vehiculos} 🚗 · ${pases.length}/${pasesRef} pases`
              : `${pasesRef} pases ${inv.confirmado ? "confirmados" : "asignados"} · sin detalle`
            }
          </p>
          {excede && (
            <p style={{ margin: "2px 0 0", fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#ef4444" }}>
              ⚠ Personas registradas exceden los pases {inv.confirmado ? "confirmados" : "asignados"}
            </p>
          )}
        </div>
        <button onClick={() => onEditar(inv)} style={btn(false, "#7c3aed")}>
          {tieneDetalle ? "Editar grupo" : "Agregar detalle"}
        </button>
      </div>

      {tieneDetalle ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {pases.map((p, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "#faf5ff",
                border: "1px solid #e9d5ff",
                borderRadius: 20,
                padding: "3px 10px",
                fontFamily: "Poppins, sans-serif",
                fontSize: 12,
                color: "#555",
              }}
            >
              {TIPO_ICON[p.tipo]} {p.nombre}
            </span>
          ))}
        </div>
      ) : (
        <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#ccc", fontStyle: "italic" }}>
          Haz clic en "Agregar detalle" para registrar las personas del grupo
        </p>
      )}
    </div>
  );
}

// ── Tab principal ─────────────────────────────────────────────────────────

const POR_PAGINA = 7;

export default function TabDetalles({ invitados }) {
  const [pasesMap,     setPasesMap]     = useState({});
  const [vehiculosMap, setVehiculosMap] = useState({});
  const [loading,      setLoading]      = useState(true);
  const [editando,     setEditando]     = useState(null);
  const [pagina,       setPagina]       = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const todos = await getAllPases();
        const map   = {};
        todos.forEach((p) => {
          if (!map[p.invitado_id]) map[p.invitado_id] = [];
          map[p.invitado_id].push(p);
        });
        setPasesMap(map);

        const vMap = {};
        invitados.forEach((i) => { vMap[i.id] = i.vehiculos ?? 0; });
        setVehiculosMap(vMap);
      } catch {
        // silent — detalles are optional
      } finally {
        setLoading(false);
      }
    })();
  }, [invitados]);

  const handleGuardar = async (invitadoId, { vehiculos, personas }) => {
    await guardarGrupo(invitadoId, { vehiculos, personas });
    setPasesMap((prev) => ({ ...prev, [invitadoId]: personas }));
    setVehiculosMap((prev) => ({ ...prev, [invitadoId]: vehiculos }));
    setEditando(null);
  };

  const asistentes   = invitados.filter((i) => !i.no_asiste);
  const totalPaginas = Math.ceil(asistentes.length / POR_PAGINA);
  const pagActual    = asistentes.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  // Totales solo sobre asistentes con detalle
  const todosPases = asistentes.flatMap((i) => pasesMap[i.id] ?? []);
  const totales = {
    h: todosPases.filter((p) => p.tipo === "adulto_hombre").length,
    m: todosPases.filter((p) => p.tipo === "adulto_mujer").length,
    b: todosPases.filter((p) => p.tipo === "nino").length,
    g: todosPases.filter((p) => p.tipo === "nina").length,
    v: asistentes.reduce((s, i) => s + (vehiculosMap[i.id] ?? 0), 0),
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center", fontFamily: "Poppins, sans-serif", color: "#aaa", fontSize: 14, marginTop: 32 }}>
        Cargando detalles...
      </p>
    );
  }

  return (
    <div>
      {/* Resumen global */}
      <div className="admin-stats" style={{ marginBottom: 20, gridTemplateColumns: "repeat(4, 1fr)" }}>
        {[
          { label: "Adultos ♂",     value: totales.h,               color: "#3b82f6" },
          { label: "Adultas ♀",     value: totales.m,               color: "#ec4899" },
          { label: "Niños",         value: totales.b,               color: "#f59e0b" },
          { label: "Niñas",         value: totales.g,               color: "#a855f7" },
          { label: "Tot. adultos",  value: totales.h + totales.m,   color: "#1d4ed8" },
          { label: "Tot. menores",  value: totales.b + totales.g,   color: "#b45309" },
          { label: "Total",         value: totales.h + totales.m + totales.b + totales.g, color: "#3b0764" },
          { label: "Vehículos 🚗",  value: totales.v,               color: "#6b7280" },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: "#fff", border: "1px solid #e9d5ff", borderRadius: 10, padding: "12px 6px", textAlign: "center" }}>
            <p style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 22, color, fontWeight: 700 }}>{value}</p>
            <p style={{ margin: 0, fontFamily: "Poppins, sans-serif", fontSize: 9, color: "#999", marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Lista */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {pagActual.map((inv) => (
          <CardDetalle
            key={inv.id}
            inv={inv}
            pases={pasesMap[inv.id] ?? []}
            vehiculos={vehiculosMap[inv.id] ?? 0}
            onEditar={setEditando}
          />
        ))}
      </div>

      {/* Paginador */}
      {totalPaginas > 1 && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 20 }}>
          <button
            onClick={() => setPagina((p) => Math.max(1, p - 1))}
            disabled={pagina === 1}
            style={btn(pagina === 1, "#7c3aed")}
          >
            ← Anterior
          </button>
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#555" }}>
            {pagina} / {totalPaginas}
          </span>
          <button
            onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
            disabled={pagina === totalPaginas}
            style={btn(pagina === totalPaginas, "#7c3aed")}
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {editando && (
          <ModalGrupo
            key="modal-grupo"
            invitado={editando}
            personasIniciales={pasesMap[editando.id] ?? []}
            vehiculosIniciales={vehiculosMap[editando.id] ?? 0}
            onGuardar={handleGuardar}
            onCerrar={() => setEditando(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

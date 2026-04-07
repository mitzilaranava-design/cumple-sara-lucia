import { useState } from "react";
import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";
import { confirmarAsistencia } from "../../api/rsvp";

// Image position: RIGHT
export default function BirthdayRSVP() {
  const [nombre,   setNombre]   = useState("");
  const [status,   setStatus]   = useState(null); // null | "loading" | "success" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  const handleConfirm = async () => {
    if (!nombre.trim()) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      await confirmarAsistencia(nombre.trim());
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("No se pudo confirmar. Por favor intenta de nuevo.");
    }
  };

  return (
    <motion.section className="birthday-section rsvp-section" {...fadeUp}>
      <div className="section-row section-row--right">

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">💌 Confirmación</p>
          <h2 className="birthday-title">¡Nos encantaría contar contigo!</h2>
          <div
            className="birthday-divider"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.5), rgba(255,255,255,0.2))" }}
          />

          <motion.p className="birthday-text" {...fadeUp}>
            Por favor confirma tu asistencia antes del{" "}
            <strong>{EVENT.rsvpDeadline}</strong>.
          </motion.p>

          {status === "success" ? (
            <motion.div
              className="rsvp-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <span className="rsvp-success__icon">🎉</span>
              <h3>¡Gracias, {nombre}!</h3>
              <p>Te esperamos con gusto el día de la fiesta. 👑</p>
            </motion.div>
          ) : (
            <div className="rsvp-form">
              <input
                className="rsvp-input"
                type="text"
                placeholder="¿Cómo te llamas?"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={status === "loading"}
                maxLength={80}
              />

              <motion.button
                className="btn-outline"
                onClick={handleConfirm}
                disabled={status === "loading" || !nombre.trim()}
                style={{ width: "100%", opacity: !nombre.trim() ? 0.6 : 1 }}
                {...fadeUp}
              >
                {status === "loading" ? "Confirmando..." : "✓ Sí Asistiré"}
              </motion.button>

              {status === "error" && (
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem" }}>
                  {errorMsg}
                </p>
              )}
            </div>
          )}
        </div>

        {/* IMAGEN derecha → agrega el archivo: public/assets/confirmacion.jpg */}
        <div className="section-img-ref section-img-ref--dark">
          <img src="/assets/confirmacion.jpg" alt="Confirmación" />
        </div>

      </div>
    </motion.section>
  );
}

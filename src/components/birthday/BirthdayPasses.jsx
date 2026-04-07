import { motion } from "framer-motion";
import { fadeUp } from "../../data/birthday";

/**
 * Personalized passes + RSVP section.
 * Handles all guest states inline so the full invitation remains visible.
 */
export default function BirthdayPasses({
  guest,
  deadlinePassed,
  respuesta,
  setRespuesta,
  numAsistentes,
  setNumAsistentes,
  confirmado,
  confirmando,
  onConfirmar,
  onRechazar,
}) {
  // Declined: from DB, or just declined in this session
  const isDeclined      = guest?.no_asiste || (confirmado && respuesta === "no");
  // Confirmed by organizers (admin set auto_confirmado)
  const isAdminConfirmed = !isDeclined && guest?.confirmado && guest?.auto_confirmado;
  // Confirmed by the guest themselves, or just now in this session
  const isConfirmed     = !isDeclined && !isAdminConfirmed && (guest?.confirmado || (confirmado && respuesta === "si"));
  const numPersonas     = guest?.num_confirmados || numAsistentes;

  return (
    <motion.section className="birthday-section birthday-passes" {...fadeUp}>
      <div className="birthday-passes__card">

        <p className="birthday-passes__label">💌 Tu invitación</p>

        <h2 className="birthday-passes__title">
          ¡Es un gusto<br />invitarte!
        </h2>

        <p className="birthday-passes__greeting">
          {guest?.nombre}, con mucho cariño<br />
          te hacemos llegar tu invitación
        </p>

        {/* Pass count */}
        <div className="birthday-passes__count-wrap">
          <span className="birthday-passes__count-num">
            {guest?.num_invitados}
          </span>
          <span className="birthday-passes__count-label">
            {guest?.num_invitados === 1 ? "Pase" : "Pases"}
          </span>
        </div>

        {/* ── State machine ── */}

        {/* 1. Declined */}
        {isDeclined && (
          <motion.div
            className="birthday-passes__no-msg"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="birthday-passes__check">💜</span>
            <p>Gracias por avisarnos.</p>
            <small>Lamentamos que no puedas acompañarnos. ¡Te deseamos lo mejor!</small>
          </motion.div>
        )}

        {/* 2a. Confirmed by organizers */}
        {isAdminConfirmed && (
          <motion.div
            className="birthday-passes__si-msg"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="birthday-passes__check">👑</span>
            <p>Tu asistencia ha sido confirmada por los organizadores</p>
            <small>
              Se han registrado{" "}
              {numPersonas} {numPersonas === 1 ? "persona" : "personas"} · ¡Te esperamos! 🎉
            </small>
          </motion.div>
        )}

        {/* 2b. Confirmed by the guest */}
        {isConfirmed && (
          <motion.div
            className="birthday-passes__si-msg"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="birthday-passes__check">✓</span>
            <p>¡Asistencia confirmada!</p>
            <small>
              {numPersonas}{" "}
              {numPersonas === 1 ? "persona" : "personas"} · ¡Con ansias de verte! 🎉
            </small>
          </motion.div>
        )}

        {/* 3. Deadline passed, no response */}
        {!isDeclined && !isAdminConfirmed && !isConfirmed && deadlinePassed && (
          <motion.div
            className="birthday-passes__closed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="birthday-passes__closed-icon">🎂</span>
            <p className="birthday-passes__closed-title">
              El plazo para confirmar ha cerrado
            </p>
            <p className="birthday-passes__closed-msg">
              Si aún deseas asistir, contáctanos directamente.
              ¡Nos encantaría saber de ti! 💜
            </p>
          </motion.div>
        )}

        {/* 4. Normal RSVP flow */}
        {!isDeclined && !isAdminConfirmed && !isConfirmed && !deadlinePassed && (
          <>
            {respuesta === null && (
              <div className="birthday-passes__pregunta">
                <motion.button
                  className="birthday-passes__btn birthday-passes__btn--si"
                  onClick={() => setRespuesta("si")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Confirmar asistencia
                </motion.button>
                <motion.button
                  className="birthday-passes__btn--link"
                  onClick={() => setRespuesta("no")}
                  whileHover={{ opacity: 0.6 }}
                >
                  No podré asistir
                </motion.button>
              </div>
            )}

            {respuesta === "si" && (
              <div className="birthday-passes__form">
                {(guest?.num_invitados ?? 1) > 1 && (
                  <>
                    <label className="birthday-passes__form-label">
                      ¿Cuántas personas asistirán?
                    </label>
                    <select
                      className="birthday-passes__select"
                      value={numAsistentes}
                      onChange={(e) => setNumAsistentes(Number(e.target.value))}
                    >
                      {Array.from({ length: guest.num_invitados }, (_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1} {i === 0 ? "persona" : "personas"}
                        </option>
                      ))}
                    </select>
                  </>
                )}
                <motion.button
                  className="birthday-passes__btn birthday-passes__btn--si"
                  onClick={onConfirmar}
                  disabled={confirmando}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {confirmando ? "Confirmando..." : "Confirmar asistencia"}
                </motion.button>
              </div>
            )}

            {respuesta === "no" && (
              <div className="birthday-passes__form">
                <p className="birthday-passes__no-aviso">
                  Lamentamos que no puedas acompañarnos.
                </p>
                <motion.button
                  className="birthday-passes__btn birthday-passes__btn--si"
                  onClick={onRechazar}
                  disabled={confirmando}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {confirmando ? "Registrando..." : "Confirmar que no asistiré"}
                </motion.button>
              </div>
            )}
          </>
        )}

      </div>
    </motion.section>
  );
}

import { motion } from "framer-motion";
import { fadeUp } from "../../data/birthday";

// Image position: LEFT
export default function BirthdayInvite() {
  return (
    <motion.section className="birthday-section" style={{ background: "var(--color-lilac-light)" }} {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/invitacion.jpg */}
        <div className="section-img-ref">
          <img src="/assets/invitacion.png" alt="Invitación Sara Lucía" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">💌 Para ti</p>
          <div className="birthday-divider" />

          <motion.h2 className="birthday-title" {...fadeUp}>
            ¡Están invitados!
          </motion.h2>

          <motion.p className="birthday-script" {...fadeUp}>
            con mucho cariño...
          </motion.p>

          <div className="birthday-divider" />

          <motion.p className="birthday-text" {...fadeUp}>
            Nos llena de alegría invitarles a celebrar juntos el cumpleaños de
            nuestra pequeña princesa. Será un día lleno de magia, risas y
            momentos especiales. ✨🌸✨
          </motion.p>
        </div>

      </div>
    </motion.section>
  );
}

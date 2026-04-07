import { motion } from "framer-motion";
import { fadeUp } from "../../data/birthday";

// Image position: LEFT
export default function BirthdayDresscode() {
  return (
    <motion.section className="birthday-section dresscode-section" {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/vestimenta.jpg */}
        <div className="section-img-ref">
          <img src="/assets/vestimenta.png" alt="Código de vestimenta" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">👑 Código de vestimenta</p>
          <h2 className="birthday-title">¡Viste tu mejor atuendo real!</h2>
          <div className="birthday-divider" />

          <div className="dresscode-card">
            <p className="dresscode-title">El reino abre sus puertas 👑</p>
            <p className="dresscode-note">
              ¡Princesas y príncipes están invitados a vestir sus mejores
              atuendos reales! Niñas y niños: corona, vestido, capa,
              espada... ¡todo vale en este reino!
            </p>
            <p className="dresscode-avoid">
              Y si eres adulto, no te preocupes —
              ¡trae a la princesa o al príncipe que llevas dentro! 🌈✨
            </p>
          </div>
        </div>

      </div>
    </motion.section>
  );
}

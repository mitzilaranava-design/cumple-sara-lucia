import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: LEFT
export default function BirthdayGodmother() {
  return (
    <motion.section className="birthday-section godmother-section" {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/madrina.jpg */}
        <div className="section-img-ref">
          <img src="/assets/madrina.png" alt="Madrina" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">🌸 Un agradecimiento especial 🌸</p>
          <h2 className="birthday-title">Madrina</h2>
          <div className="birthday-divider" />

          <motion.p className="birthday-text" {...fadeUp}>
            Gracias por ser parte de la vida de Sara Lucía y por todo tu amor y apoyo.
            Tu presencia hace cada momento más especial. 🌸
          </motion.p>

          <motion.p className="godmother-name" {...fadeUp}>
            {EVENT.godmother}
          </motion.p>
        </div>

      </div>
    </motion.section>
  );
}

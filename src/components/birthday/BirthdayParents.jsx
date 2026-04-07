import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: RIGHT
export default function BirthdayParents() {
  return (
    <motion.section className="birthday-section parents-section" {...fadeUp}>
      <div className="section-row section-row--right">

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">Con el cariño de</p>
          <h2 className="birthday-title">mamá y papá</h2>
          <div className="birthday-divider" />

          <motion.p className="parents-names" {...fadeUp}>
            {EVENT.parents}
          </motion.p>

          <motion.p className="birthday-text" {...fadeUp}>
            Con todo nuestro amor para ti, Sara
          </motion.p>
        </div>

        {/* IMAGEN derecha → agrega el archivo: public/assets/padres.jpg */}
        <div className="section-img-ref">
          <img src="/assets/padres.png" alt="Papás de Sara Lucía" />
        </div>

      </div>
    </motion.section>
  );
}

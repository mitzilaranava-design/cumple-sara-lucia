import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: RIGHT
export default function BirthdayFarewell() {
  return (
    <motion.section className="birthday-section farewell-section" {...fadeUp}>
      <div className="section-row section-row--right">

        {/* Content */}
        <div className="section-row__content">
          <motion.span
            className="farewell-script"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            ¡No faltes!
          </motion.span>

          <motion.h2 className="birthday-title" {...fadeUp}>
            {EVENT.name}
          </motion.h2>

          <motion.p
            style={{
              color: "var(--color-pink-light)",
              fontFamily: "var(--font-script)",
              fontSize: "1.3rem",
              marginBottom: "16px",
            }}
            {...fadeUp}
          >
            cumple años 🎂
          </motion.p>

          <motion.p
            className="birthday-text"
            style={{ color: "rgba(255,255,255,0.8)" }}
            {...fadeUp}
          >
            Nos vemos pronto. ¡Será una fiesta mágica llena de magia y color!
          </motion.p>

          <p className="farewell-footer">Con amor de la familia ✨</p>
        </div>

        {/* IMAGEN derecha → agrega el archivo: public/assets/despedida.jpg */}
        <div className="section-img-ref section-img-ref--dark">
          <img src="/assets/despedida.png" alt="¡No faltes!" />
        </div>

      </div>

      <p className="farewell-made-by">
        Elaborado con 💜 por {EVENT.parents}
      </p>
    </motion.section>
  );
}

import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: LEFT
export default function BirthdayChurch() {
  const handleMap = () => {
    window.open(EVENT.church.mapsUrl, "_blank");
  };

  return (
    <motion.section className="birthday-section venue-section" {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/iglesia.jpg */}
        <div className="section-img-ref">
          <img src="/assets/iglesia.jpg" alt="Parroquia San José Obrero" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">⛪ Ceremonia de Presentación</p>
          <div className="venue-card">
            <h2 className="venue-name">{EVENT.church.name}</h2>
            <p className="venue-time">🕙 {EVENT.church.time}</p>

            <motion.button
              className="btn-primary"
              onClick={handleMap}
              {...fadeUp}
              style={{ width: "100%" }}
            >
              📍 Abrir Mapa
            </motion.button>
          </div>
        </div>

      </div>
    </motion.section>
  );
}

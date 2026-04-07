import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

export default function BirthdayChurch() {
  const handleMap = () => {
    window.open(EVENT.church.mapsUrl, "_blank");
  };

  return (
    <motion.section className="birthday-section venue-section" {...fadeUp}>
      <div className="venue-block">

        <p className="birthday-label">⛪ Ceremonia de Presentación</p>

        <div className="section-img-ref venue-img">
          <img src="/assets/iglesia.jpg" alt="Parroquia San José Obrero" />
        </div>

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
    </motion.section>
  );
}

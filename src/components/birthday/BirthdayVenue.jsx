import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

export default function BirthdayVenue() {
  const handleMap = () => {
    window.open(EVENT.venue.mapsUrl, "_blank");
  };

  return (
    <motion.section className="birthday-section venue-section" {...fadeUp}>
      <div className="venue-block">

        <p className="birthday-label">📍 Recepción</p>

        <div className="section-img-ref venue-img">
          <img src="/assets/salon.png" alt="Salón de fiestas" />
        </div>

        <div className="venue-card">
          <h2 className="venue-name">{EVENT.venue.name}</h2>
          <p className="venue-time">🕓 {EVENT.time}</p>
          <p className="venue-address">{EVENT.venue.address}</p>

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

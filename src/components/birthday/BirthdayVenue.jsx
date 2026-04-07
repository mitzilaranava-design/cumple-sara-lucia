import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: RIGHT
export default function BirthdayVenue() {
  const handleMap = () => {
    window.open(EVENT.venue.mapsUrl, "_blank");
  };

  return (
    <motion.section className="birthday-section venue-section" {...fadeUp}>
      <div className="section-row section-row--right">

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">📍 Recepción</p>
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

        {/* IMAGEN derecha → agrega el archivo: public/assets/salon.jpg */}
        <div className="section-img-ref">
          <img src="/assets/salon.png" alt="Salón de fiestas" />
        </div>

      </div>
    </motion.section>
  );
}

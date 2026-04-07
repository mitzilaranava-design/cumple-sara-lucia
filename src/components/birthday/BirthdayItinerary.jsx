import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

// Image position: LEFT
export default function BirthdayItinerary() {
  return (
    <motion.section className="birthday-section itinerary-section" {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/itinerario.jpg */}
        <div className="section-img-ref">
          <img src="/assets/itinerario.jpg" alt="Itinerario" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">🗓️ Itinerario</p>
          <h2 className="birthday-title">El plan del día</h2>
          <div className="birthday-divider" />

          <div className="itinerary-grid">
            {EVENT.schedule.map((item) => (
              <motion.div key={item.time} className="itinerary-card" {...fadeUp}>
                <span className="itinerary-card__icon">{item.icon}</span>
                <h3 className="itinerary-card__title">{item.event}</h3>
                <p className="itinerary-card__time">{item.time}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}

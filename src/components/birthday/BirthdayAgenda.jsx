import { motion } from "framer-motion";
import { EVENT, EVENT_DATE, fadeUp } from "../../data/birthday";
import { openGoogleCalendar } from "../../utils/calendar";

// Image position: LEFT
export default function BirthdayAgenda() {
  const handleCalendar = () => {
    openGoogleCalendar({
      title: EVENT.title,
      date: EVENT_DATE,
      duration: 300,
      location: EVENT.venue.address,
    });
  };

  return (
    <motion.section className="birthday-section agenda-section" {...fadeUp}>
      <div className="section-row section-row--left">

        {/* IMAGEN izquierda → agrega el archivo: public/assets/agenda.jpg */}
        <div className="section-img-ref">
          <img src="/assets/agenda.png" alt="Agenda del cumpleaños" />
        </div>

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">🎉 El programa del día</p>
          <h2 className="birthday-title">Agenda</h2>
          <div className="birthday-divider" />

          <ul className="timeline">
            {EVENT.schedule.map((item) => (
              <motion.li key={item.time} className="timeline__item" {...fadeUp}>
                <span className="timeline__time">{item.time}</span>
                <span className="timeline__dot" />
                <span className="timeline__event">
                  {item.icon} {item.event}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.button
            className="btn-calendar"
            onClick={handleCalendar}
            style={{ marginTop: "24px" }}
            {...fadeUp}
          >
            📅 Agregar al calendario
          </motion.button>
        </div>

      </div>
    </motion.section>
  );
}

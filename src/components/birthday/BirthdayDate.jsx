import { motion } from "framer-motion";
import { EVENT, EVENT_DATE, fadeUp } from "../../data/birthday";
import { openGoogleCalendar } from "../../utils/calendar";
import Countdown from "../Countdown";

// Image position: RIGHT
export default function BirthdayDate() {
  const handleCalendar = () => {
    openGoogleCalendar({
      title: EVENT.title,
      date: EVENT_DATE,
      duration: 300,
      description: "¡Cumpleaños de Sara Lucía! Ven a celebrar con nosotros.",
      location: EVENT.venue.address,
    });
  };

  const day   = EVENT_DATE.getDate();
  const month = EVENT_DATE.toLocaleDateString("es-MX", { month: "long" });
  const year  = EVENT_DATE.getFullYear();

  return (
    <motion.section className="birthday-section date-section" {...fadeUp}>
      <div className="section-row section-row--right">

        {/* Content */}
        <div className="section-row__content">
          <p className="birthday-label">📅 ¡Anota la fecha!</p>
          <h2 className="birthday-title">La gran fecha</h2>
          <div
            className="birthday-divider"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))" }}
          />

          <motion.div className="date-display" {...fadeUp}>
            <span className="date-display__day">{day}</span>
            <p className="date-display__month">{month} {year}</p>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem", marginTop: "4px", letterSpacing: "2px" }}>
              {EVENT.time}
            </p>
          </motion.div>

          <Countdown targetDate={EVENT_DATE} />

          <motion.button
            className="btn-outline"
            onClick={handleCalendar}
            style={{ marginTop: "20px" }}
            {...fadeUp}
          >
            📅 Agregar a Google Calendar
          </motion.button>
        </div>

        {/* IMAGEN derecha → agrega el archivo: public/assets/fecha.jpg */}
        <div className="section-img-ref section-img-ref--dark">
          <img src="/assets/fecha.png" alt="Fecha del cumpleaños" />
        </div>

      </div>
    </motion.section>
  );
}

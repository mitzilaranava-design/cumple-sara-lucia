import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Countdown({ targetDate }) {
  const [time, setTime] = useState({ days: "--", hours: "--", minutes: "--", seconds: "--" });

  useEffect(() => {
    const tick = () => {
      const diff = targetDate - new Date();
      if (diff <= 0) {
        setTime({ days: "0", hours: "0", minutes: "0", seconds: "0" });
        return;
      }
      setTime({
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { value: time.days,    label: "Días" },
    { value: time.hours,   label: "Horas" },
    { value: time.minutes, label: "Min" },
    { value: time.seconds, label: "Seg" },
  ];

  return (
    <motion.div
      className="countdown"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      {units.map(({ value, label }) => (
        <div key={label} className="countdown__box">
          <span className="countdown__num">{value}</span>
          <small className="countdown__label">{label}</small>
        </div>
      ))}
    </motion.div>
  );
}

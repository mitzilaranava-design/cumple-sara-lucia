import { motion } from "framer-motion";
import { EVENT, fadeUp } from "../../data/birthday";

export default function BirthdayCover() {
  return (
    <section className="birthday-section cover-section">

      {/* Floating sparkle decorations */}
      <div className="cover-sparkles" aria-hidden="true">
        <span className="cover-sparkle cover-sparkle--1">✨</span>
        <span className="cover-sparkle cover-sparkle--2">⭐</span>
        <span className="cover-sparkle cover-sparkle--3">🌸</span>
        <span className="cover-sparkle cover-sparkle--4">💫</span>
        <span className="cover-sparkle cover-sparkle--5">✨</span>
        <span className="cover-sparkle cover-sparkle--6">🌸</span>
        <span className="cover-sparkle cover-sparkle--7">⭐</span>
        <span className="cover-sparkle cover-sparkle--8">💫</span>
      </div>

      <div className="birthday-section__inner">

        {/* Top label */}
        <motion.p className="birthday-label" {...fadeUp}>
          ✨ ¡Queremos invitarte a celebrar! ✨
        </motion.p>

        {/* Main name */}
        <motion.h1
          className="birthday-title"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {EVENT.name}
        </motion.h1>

        {/* Age + subtitle */}
        <motion.p className="cover-subtitle" {...fadeUp}>
          cumple años 🎂
        </motion.p>

        <motion.div className="cover-age-badge" {...fadeUp}>
          🎈 {EVENT.age} añitos 🎈
        </motion.div>

        {/* Decorative divider */}
        <motion.div className="cover-divider" {...fadeUp} />

        {/* Princess image */}
        <motion.div className="cover-princess-wrap" {...fadeUp}>
          <img src="/assets/princess.png" alt="Sara Lucía" />
        </motion.div>

        {/* Date + time badge */}
        <motion.div className="cover-date-badge" {...fadeUp}>
          📅 {EVENT.date} &nbsp;·&nbsp; 🕓 {EVENT.time}
        </motion.div>

        {/* Decorative flowers row */}
        <motion.p className="cover-flowers" aria-hidden="true" {...fadeUp}>
          🌸 🌷 👑 🌷 🌸
        </motion.p>

      </div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        ↓
      </motion.div>
    </section>
  );
}

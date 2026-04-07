import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import BirthdayPage   from "./pages/BirthdayPage.jsx";
import InvitationPage from "./pages/InvitationPage.jsx";
import Admin          from "./pages/Admin.jsx";

const pageVariants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1,    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, scale: 1.02, transition: { duration: 0.3,  ease: [0.25, 0.46, 0.45, 0.94] } },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/"        element={<BirthdayPage />} />
          <Route path="/inv/:id" element={<InvitationPage />} />
          <Route path="/admin"   element={<Admin />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

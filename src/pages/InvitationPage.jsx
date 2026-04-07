import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getGuest, confirmarAsistencia, marcarNoAsiste, marcarInvitacionLeida } from "../api/guests";
import { AUDIO_SRC, RSVP_DEADLINE } from "../data/birthday";
import "../styles/Birthday.css";
import MusicEqualizer from "../components/MusicEqualizer";

// Birthday sections
import BirthdayCover      from "../components/birthday/BirthdayCover";
import BirthdayInvite     from "../components/birthday/BirthdayInvite";
import BirthdayParents    from "../components/birthday/BirthdayParents";
//import BirthdayGodmother  from "../components/birthday/BirthdayGodmother";
import BirthdayDate       from "../components/birthday/BirthdayDate";
import BirthdayAgenda     from "../components/birthday/BirthdayAgenda";
import BirthdayChurch     from "../components/birthday/BirthdayChurch";
import BirthdayVenue      from "../components/birthday/BirthdayVenue";
import BirthdayPasses     from "../components/birthday/BirthdayPasses";
import BirthdayDresscode  from "../components/birthday/BirthdayDresscode";
import BirthdayFarewell   from "../components/birthday/BirthdayFarewell";

const ID_REGEX = /^[a-zA-Z0-9_-]{1,80}$/;

export default function InvitationPage() {
  const { id } = useParams();

  const [guest,          setGuest]          = useState(null);
  const [loading,        setLoading]        = useState(true);
  const [respuesta,      setRespuesta]      = useState(null); // null | "si" | "no"
  const [numAsistentes,  setNumAsistentes]  = useState(1);
  const [confirmando,    setConfirmando]    = useState(false);
  const [confirmado,     setConfirmado]     = useState(false);
  const [error,          setError]          = useState(null);

  useEffect(() => {
    if (!ID_REGEX.test(id)) {
      setError("Invitación no válida");
      setLoading(false);
      return;
    }
    getGuest(id)
      .then((data) => {
        setGuest(data);
        if (data) {
          setNumAsistentes(data.num_invitados ?? 1);
          if (!data.invitacion_leida) marcarInvitacionLeida(id).catch(() => {});
        }
        setError(!data ? "Invitación no válida" : null);
      })
      .catch(() => setError("Invitación no válida"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleConfirmar = async () => {
    if (!guest) return;
    setConfirmando(true);
    try {
      await confirmarAsistencia(guest.id, numAsistentes);
      setConfirmado(true);
    } catch {
      setError("No se pudo confirmar. Intenta de nuevo.");
    } finally {
      setConfirmando(false);
    }
  };

  const handleRechazar = async () => {
    if (!guest) return;
    setConfirmando(true);
    try {
      await marcarNoAsiste(guest.id);
      setConfirmado(true);
    } catch {
      setError("No se pudo registrar. Intenta de nuevo.");
    } finally {
      setConfirmando(false);
    }
  };

  // ── Guard: loading ────────────────────────────────────────────
  if (loading) {
    return (
      <div className="inv-guard">
        <div className="inv-guard__spinner">👑</div>
        <p>Cargando tu invitación...</p>
      </div>
    );
  }

  // ── Guard: invalid ────────────────────────────────────────────
  if (error && !guest) {
    return (
      <div className="inv-guard">
        <p className="inv-guard__error">Este enlace no es válido. 💜</p>
      </div>
    );
  }

  // ── Main invitation ───────────────────────────────────────────
  const deadlinePassed = new Date() > RSVP_DEADLINE;
  return (
    <div className="app">
      <MusicEqualizer src={AUDIO_SRC} />
      <BirthdayCover />
      <BirthdayInvite />
      <BirthdayParents />
      {/* <BirthdayGodmother /> */}
      <BirthdayDate />
      <BirthdayAgenda />
      <BirthdayChurch />
      <BirthdayVenue />

      <BirthdayPasses
        guest={guest}
        deadlinePassed={deadlinePassed}
        respuesta={respuesta}
        setRespuesta={setRespuesta}
        numAsistentes={numAsistentes}
        setNumAsistentes={setNumAsistentes}
        confirmado={confirmado}
        confirmando={confirmando}
        onConfirmar={handleConfirmar}
        onRechazar={handleRechazar}
      />

      <BirthdayDresscode />
      <BirthdayFarewell />
    </div>
  );
}

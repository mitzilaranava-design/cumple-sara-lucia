import "../styles/Birthday.css";

export default function BirthdayPage() {
  return (
    <div className="inv-guard">
      <p className="inv-guard__error">
        Este enlace no es válido. 💜
      </p>
      <p style={{ color: "#6b7280", fontFamily: "Poppins, sans-serif", fontSize: "0.9rem", marginTop: "8px" }}>
        Usa el link personalizado que te enviamos para ver tu invitación.
      </p>
    </div>
  );
}

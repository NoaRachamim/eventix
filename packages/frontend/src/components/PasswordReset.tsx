import React, { useState } from "react";
import styles from "../css/Login.module.css";
import { apiService } from "../services/apiServices";

interface PasswordResetProps {
  onClose: () => void;
}

const PasswordReset: React.FC<PasswordResetProps> = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // איפוס הטופס וסגירת החלון
  const handleClose = () => {
    setEmail("");
    setSent(false);
    setError("");
    onClose();
  };

  // שליחת בקשה ל-backend לשליחת קישור איפוס סיסמה
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiService.post("/auth/forgot-password", { email });
      setSent(true); // מציג הודעה שהקישור נשלח
    } catch (err: any) {
      setError("שליחת המייל נכשלה. נסה שוב.");
    }
  };

  return (
    <div className={styles.overlay}>
      <div
        className={styles.card}
        style={{ maxWidth: 400, margin: "0 auto", position: "relative" }}
      >
        <button
          onClick={handleClose}
          style={{
            position: "absolute",
            left: 16,
            top: 16,
            background: "none",
            border: "none",
            fontSize: 22,
            cursor: "pointer",
            color: "#888",
          }}
          aria-label="סגור"
        >
          ×
        </button>
        <h2 className={styles.subtitle}>שחזור סיסמה</h2>
        {sent ? (
          // הודעה לאחר שליחת הבקשה
          <div style={{ textAlign: "center", color: "#16a34a", fontWeight: 500 }}>
            אם כתובת המייל קיימת במערכת, נשלח אליך קישור לאיפוס סיסמה.<br />
            בדוק/י את תיבת הדואר שלך.
          </div>
        ) : (
          // טופס להזנת מייל
          <form onSubmit={handleSubmit} className={styles.form}>
            <p style={{ textAlign: "center", marginBottom: 12 }}>
              נא להזין את כתובת המייל שלך.<br />
              נשלח אליך קישור לאיפוס סיסמה.
            </p>
            <label className={styles.label} htmlFor="reset-email">
              אימייל
            </label>
            <input
              id="reset-email"
              type="email"
              className={styles.input}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
            />
            {error && <div className={styles.errorText}>{error}</div>}
            <button
              type="submit"
              className={styles.submitButton}
              style={{ marginTop: 16 }}
              disabled={!email}
            >
              שלח קישור לאיפוס סיסמה
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default PasswordReset;
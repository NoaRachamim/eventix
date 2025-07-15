import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiService } from "../services/apiServices";

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [newPassword, setNewPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiService.post('/password/reset-password', { token, newPassword });
      setSuccess(true);
    } catch {
      setError("איפוס הסיסמה נכשל. נסה שוב.");
    }
  };

  return (
    <div>
      <h2>איפוס סיסמה</h2>
      {success ? (
        <div>הסיסמה אופסה בהצלחה!</div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>סיסמה חדשה:</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
          />
          {error && <div style={{ color: "red" }}>{error}</div>}
          <button type="submit">אפס סיסמה</button>
        </form>
      )}
    </div>
  );
};

export default ResetPasswordPage;
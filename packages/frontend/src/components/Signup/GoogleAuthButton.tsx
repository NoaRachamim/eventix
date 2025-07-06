/**
 * GoogleAuthButton component
 * Renders a button for Google authentication/signup.
 * Handles the Google OAuth flow and provides feedback to the user.
 */
// כפתור התחברות עם גוגל שמבצע קריאה לשרת עם טוקן התחברות
import React from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

export function GoogleAuthButton() {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse: any) => {
    if (credentialResponse.credential) {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/auth/google/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: credentialResponse.credential }),
        });

        if (response.status === 409) {
          alert("האימייל כבר רשום. נא להתחבר.");
          navigate("/login");
          return;
        }

        if (!response.ok) throw new Error("Google registration failed");

        const result = await response.json();

        if (result.isNewUser) {
          
          localStorage.setItem("currentUser", JSON.stringify(result.user));
          navigate("/");
        } else {
          alert("המשתמש כבר קיים, מתבצע מעבר לדף התחברות");
          navigate("/login");
        }
      } catch (error) {
        alert("שגיאה בהתחברות עם גוגל");
      }
    }
  };

  return <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => console.log("Google Login Failed")} />;
}

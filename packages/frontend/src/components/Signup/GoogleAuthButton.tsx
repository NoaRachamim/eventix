// /**
//  * GoogleAuthButton component
//  * Renders a button for Google authentication/signup.
//  * Handles the Google OAuth flow and provides feedback to the user.
//  */

// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { GoogleLogin } from "@react-oauth/google";
// import { toast } from 'react-toastify';
// export function GoogleAuthButton() {
//   const navigate = useNavigate();

//   const handleGoogleSuccess = async (credentialResponse: any) => {
//     if (credentialResponse.credential) {
//       try {
//         const response = await fetch(`${process.env.REACT_APP_API_URL}/auth/google/register`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ token: credentialResponse.credential }),
//         });

//         if (response.status === 409) {
//           toast.error("האימייל כבר רשום. נא להתחבר");
//           setTimeout(() => navigate("/login"), 2000);
//           return;
//         }

//         if (!response.ok) throw new Error("Google registration failed");

//         const result = await response.json();

//         if (result.isNewUser) {
          
//           localStorage.setItem("currentUser", JSON.stringify(result.user));

//           toast.success("ההרשמה בוצעה בהצלחה!");
//               setTimeout(() => navigate("/events"), 2000);
//         } else {
//           toast.error("המשתמש כבר קיים, מתבצע מעבר לדף התחברות");
//           setTimeout(() => navigate("/login"), 2000);
         
//         }
//       } catch (error) {
//         alert("שגיאה בהתחברות עם גוגל");
//       }
//     }
//   };

//   return <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => console.log("Google Login Failed")} />;
// // }
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { GoogleLogin } from "@react-oauth/google";
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import i18n from '../../i18n/i18n';
// import { useTranslation } from "react-i18next";

// export function GoogleAuthButton() {
//   const navigate = useNavigate();
//   const { t } = useTranslation();
//   console.log("typeof t:", typeof t, t);
//   const handleGoogleSuccess = async (credentialResponse: any) => {
//     if (credentialResponse.credential) {
//       try {
        
//         const response = await fetch(`${process.env.REACT_APP_API_URL}/auth/google/register`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ token: credentialResponse.credential }),
//         });

//         if (response.status === 409) {
//           toast.error(t("signupForm.google.emailExists"));
//           setTimeout(() => navigate("/login"), 2000);
//           return;
//         }

//         if (!response.ok) throw new Error("Google registration failed");

//         const result = await response.json();

//         if (result.isNewUser) {
//           localStorage.setItem("currentUser", JSON.stringify(result.user));
//           toast.success(t("signupForm.google.success"));
//           setTimeout(() => navigate("/events"), 2000);
//         } else {
//           toast.error(t("signupForm.google.emailExists"));
//           setTimeout(() => navigate("/login"), 2000);
//         }
//       } catch (error) {
//         toast.error(t("signupForm.google.error"));
//       }
//     }
//   };

//   return <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => toast.error(t("signupForm.google.error"))} />;
// }
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { GoogleLogin } from "@react-oauth/google";
// import { toast } from 'react-toastify';
// import { useTranslation } from "react-i18next";
// import { registerWithGoogle, getAuthenticatedUser } from "../../services/authService"; // 🆕 שימוש ב־apiService

// export function GoogleAuthButton() {
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const handleGoogleSuccess = async (credentialResponse: any) => {
//     if (credentialResponse.credential) {
//       try {
//         // 🟢 1. קריאה לרישום עם גוגל (שומרת קוקיז)
//         const result = await registerWithGoogle(credentialResponse.credential);

//         if (result.isNewUser) {
//           // 🟢 2. עכשיו נמשוך את המשתמש המחובר מתוך /auth/user
//           const user = await getAuthenticatedUser();

//           // 🟢 3. נשמור בלוקאל סטורג' (כולל name)
//           localStorage.setItem("currentUser", JSON.stringify(user));

//           toast.success(t("signupForm.google.success"));
//           setTimeout(() => navigate("/events"), 2000);
//         } else {
//           toast.error(t("signupForm.google.emailExists"));
//           setTimeout(() => navigate("/login"), 2000);
//         }
//       } catch (error) {
//         toast.error(t("signupForm.google.error"));
//       }
//     }
//   };

//   return (
//     <GoogleLogin
//       onSuccess={handleGoogleSuccess}
//       onError={() => toast.error(t("signupForm.google.error"))}
//     />
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { registerWithGoogle, getAuthenticatedUser } from "../../services/authService";

export function GoogleAuthButton() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleGoogleSuccess = async (credentialResponse: any) => {
    if (credentialResponse.credential) {
      try {
        const result = await registerWithGoogle(credentialResponse.credential);

        if (result.isNewUser) {
          const user = await getAuthenticatedUser();
          localStorage.setItem("currentUser", JSON.stringify(user));

          toast.success(t("signupForm.google.success"));
          setTimeout(() => navigate("/events"), 2000);
        } else {
          toast.error(t("signupForm.google.emailExists"));
          setTimeout(() => navigate("/login"), 2000);
        }
      } catch (error) {
        console.error("Google auth error:", error);
        toast.error(t("signupForm.google.error"));
      }
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => toast.error(t("signupForm.google.error"))}
    />
  );
}

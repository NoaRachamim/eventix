import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

declare global {
  interface Window {
    google: any;
  }
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleCredentialResponse = (response: any) => {
    fetch(`${process.env.REACT_APP_API_URL}/users/verifyGoogleToken`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: response.credential }),
      credentials: "include"
    })
      .then(res => {
        if (res.status === 404) {
          alert("User does not exist. Proceeding to registration...");
          // navigate('/register');
          return;
        }
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data?.success) {
          alert("✅ Login successful! Redirecting...");
           navigate('/events');
        } else {
          console.warn("Login failed:", data);
        }
      })
      .catch(error => {
        console.error("Error verifying Google token:", error);
      });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const btn = document.getElementById("google-signin-button");
      if (window.google && window.google.accounts && btn) {
        clearInterval(interval);
        window.google.accounts.id.initialize({
          client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID!,
          callback: handleCredentialResponse,
        });
        window.google.accounts.id.renderButton(btn, {
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: "250",
          locale: "en",
          logo_alignment: "left",
        });
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: '50px',
      position: 'relative',
      height: '0', // חשוב כדי שהכפתור לא יברח
    }}>
      <div
        id="google-signin-button"
        style={{
          minHeight: "10px",
          position:"relative",
          top:"480px" 
        }}
      ></div>
    </div>
  );
};

export default LoginPage;

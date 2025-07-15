import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaEnvelope, FaLock } from "react-icons/fa";
import styles from "../css/Login.module.css";
import LoginPage from "./LoginPage";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { existUserInEmailVerify, loginUser, fetchAuthenticatedUser } from "../services/usersService";
import { useTranslation } from "react-i18next";

const UserIcon = FaEnvelope as React.FC;
const UserIcon2 = FaLock as React.FC;
const EyeIcon = FaEye as React.FC;
const EyeSlashIcon = FaEyeSlash as React.FC;
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  //   const navigate = useNavigate();
  //  const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     debugger;
  //     const response = await fetch("http://localhost:3000/api/users/login", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json"
  //       },
  //       credentials: "include",
  //       body: JSON.stringify({ email, password })
  //     });
  //     const data = await response.json();
  //     if (response.ok && data.success) {
  //       toast.success("Login successful!");
  //       setTimeout(() => {
  //     //     const s=localStorage.getItem('eventShsredUrl')
  //     // if(s!=null){
  //     //   localStorage.removeItem('eventShsredUrl')
  //     //  navigate(s)
  //     // }
  //     // else{
  //     //   navigate('/events')
  //     // }
  //         navigate("/ChangePassword");
  //       }, 1000);
  //     } else {
  //       toast.error(data.error || "Login failed");
  //     }
  //   } catch (error) {
  //     console.error("Login error:", error);
  //     toast.error("Something went wrong");
  //   }
  // };
  const [showPassword, setShowPassword] = useState(false);
  const { t }: { t: (key: string) => string } = useTranslation();

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const loginSuccessful = await loginUser(email, password);
      if (loginSuccessful) {
        // הצגת ההודעה על הצלחה

        try {
          const user = await fetchAuthenticatedUser();
          const userId = user.id;
          console.log("User ID:", userId);
          const response = await existUserInEmailVerify(userId);
          console.log("Response from existUserInEmailVerify:", response);
          console.log("Response from existUserInEmailVerify:", response);

          if (response) {
            navigate("/verify");
          } else {
            // לאחר שההודעה הוצגה, נעבור לעמוד EVENTS
            toast.success("Login successful!");

            setTimeout(async () => {
              const s = localStorage.getItem('eventSharedUrl');
              if (s != null) {
                localStorage.removeItem('eventSharedUrl');
                navigate(s);
              } else {
                navigate('/events');
              }
            }, 3000);
          }
        } catch (error: any) {
          toast.error("Error fetching user data. Please try again.");
        }
      }
      // המתנה של שנייה לפני המעבר לעמוד

    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message || "Something went wrong");
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(!/\S+@\S+\.\S+/.test(value) ? "*Please enter a valid email address." : "");
  };

  return (

    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>{t('title')}</h1>
        <h2 className={styles.subtitle}>{t('Login.login')}</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label htmlFor="email" className={styles.label}>{t('Login.email')}</label>
            <div className={styles.inputWrapper}>
              <span className={styles.icon}>
                <UserIcon />
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={handleEmailChange}
                required
                className={styles.input}
              />
            </div>
            {emailError && <p className={styles.errorText}>{t('Login.email_error')}</p>}
          </div>

          <div>
            <label htmlFor="password" className={styles.label}>{t('Login.password')}</label>
            <div className={styles.inputWrapper} style={{ position: "relative" }}>
              <span className={styles.icon}>
                <UserIcon2 />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className={styles.input}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#888"
                }}
              >
                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </span>
            </div>
          </div>


          <button
            type="submit"
            disabled={!email || !password || !!emailError}
            className={`${styles.submitButton} ${(!email || !password || !!emailError) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {t('Login.login')}
          </button>
          <LoginPage />


        </form>

        <p className={styles.linkText}>
          {t('Login.forgot_password')}{" "}
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => navigate("/changePassword")}
          >
            {t('Login.change_here')}
          </button>
        </p>
        <p className={styles.linkText}>
          {t('Login.create_account')}{" "}
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => navigate("/register")}
          >
            {t('Login.create')}
          </button>
        </p>
        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </div>
  );
}
export default Login;

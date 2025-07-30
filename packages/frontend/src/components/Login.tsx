import React, { useState } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaEnvelope, FaLock } from "react-icons/fa";
import styles from "../css/Login.module.css";
import LoginPage from "./LoginPage";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { fetchAuthenticatedUser, loginUser ,existUserInEmailVerify} from "../services/usersService";
import { useTranslation } from "react-i18next";
// import AverageAttendeesCard from '../components/AverageAttendees';
import { useAuth } from '../context/AuthContext';

const UserIcon = FaEnvelope as React.FC;
const UserIcon2 = FaLock as React.FC;
const EyeIcon = FaEye as React.FC;
const EyeSlashIcon = FaEyeSlash as React.FC;
function Login() {
  const location = useLocation();

  const from = (location.state?.from?.pathname + location.state?.from?.search) || '/';

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const params = new URLSearchParams(window.location.search);
  const redirectPath = params.get("redirect");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const loginSuccessful = await loginUser(email, password);
      if (loginSuccessful) {
        // הצגת ההודעה על הצלחה

        try {
          const user = await fetchAuthenticatedUser();
          const userId = user.id;
          const response = await existUserInEmailVerify(userId);
          console.log("I am in login", response);
          if (response==="signup") {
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
          {/* <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}> */}
          <LoginPage />
          {/* </GoogleOAuthProvider> */}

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
      </div>
    </div>
  );
}
export default Login;

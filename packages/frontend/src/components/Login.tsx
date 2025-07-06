import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaEnvelope, FaLock } from "react-icons/fa";
import styles from "../css/Login.module.css";
import LoginPage from "./LoginPage";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../services/usersService";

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

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const loginSuccessful = await loginUser(email, password);
      if (loginSuccessful) {
        toast.success("Login successful!");
        setTimeout(() => navigate("/events"), 1000);
      }
    } catch (error: any) {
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
        <h1 className={styles.title}>Eventix</h1>
        <h2 className={styles.subtitle}>Login</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label htmlFor="email" className={styles.label}>Email</label>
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
            {emailError && <p className={styles.errorText}>{emailError}</p>}
          </div>

          <div>
            <label htmlFor="password" className={styles.label}>Password</label>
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
            Login
          </button>
            <LoginPage />

         
        </form>

        <p className={styles.linkText}>
          Forget the password?{" "}
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => navigate("/changePassword")}
          >
            Change here
          </button>
        </p>
        <p className={styles.linkText}>
          Don't have an account?{" "}
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => navigate("/register")}
          >
            Register here
          </button>
        </p>
        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </div>
  );
}
export default Login;

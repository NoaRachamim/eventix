
// import { useNavigate } from 'react-router-dom';
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import { FaEnvelope, FaLock } from "react-icons/fa";
// import styles from "../css/Login.module.css";
// import LoginPage from "./LoginPage";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import { loginUser } from "../services/usersService";
// import PasswordReset from "./PasswordReset";
// import { useState } from 'react';

// const UserIcon = FaEnvelope as React.FC;
// const UserIcon2 = FaLock as React.FC;
// const EyeIcon = FaEye as React.FC;
// const EyeSlashIcon = FaEyeSlash as React.FC;

// function Login() {
//   const [showReset, setShowReset] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const loginSuccessful = await loginUser(email, password);
//       if (loginSuccessful) {
//         toast.success("Login successful!");
//         setTimeout(() => navigate("/events"), 1000);
//       }
//     } catch (error: any) {
//       toast.error(error.message || "Something went wrong");
//     }
//   };

//   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setEmail(value);
//     setEmailError(!/\S+@\S+\.\S+/.test(value) ? "*Please enter a valid email address." : "");
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.card}>
//         <h1 className={styles.title}>Eventix</h1>
//         <h2 className={styles.subtitle}>Login</h2>

//         <form onSubmit={handleSubmit} className={styles.form}>
//           <div>
//             <label htmlFor="email" className={styles.label}>Email</label>
//             <div className={styles.inputWrapper}>
//               <span className={styles.icon}>
//                 <UserIcon />
//               </span>
//               <input
//                 type="email"
//                 id="email"
//                 value={email}
//                 onChange={handleEmailChange}
//                 required
//                 className={styles.input}
//               />
//             </div>
//             {emailError && <p className={styles.errorText}>{emailError}</p>}
//           </div>

//           <div>
//             <label htmlFor="password" className={styles.label}>Password</label>
//             <div className={styles.inputWrapper} style={{ position: "relative" }}>
//               <span className={styles.icon}>
//                 <UserIcon2 />
//               </span>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 id="password"
//                 value={password}
//                 onChange={e => setPassword(e.target.value)}
//                 required
//                 className={styles.input}
//               />
//               <span
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{
//                   position: "absolute",
//                   right: "10px",
//                   top: "50%",
//                   transform: "translateY(-50%)",
//                   cursor: "pointer",
//                   color: "#888"
//                 }}
//               >
//                 {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
//               </span>
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={!email || !password || !!emailError}
//             className={`${styles.submitButton} ${(!email || !password || !!emailError) ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             Login
//           </button>
//           <LoginPage />
//         </form>

//         <p className={styles.linkText}>
//           Forget the password?{" "}
//           <button
//             type="button"
//             className={styles.linkButton}
//             onClick={() => setShowReset(true)}
//           >
//             Click here
//           </button>
//         </p>
//         <p className={styles.linkText}>
//           Don't have an account?{" "}
//           <button
//             type="button"
//             className={styles.linkButton}
//             onClick={() => navigate("/register")}
//           >
//             Register here
//           </button>
//         </p>

//         <ToastContainer position="top-center" autoClose={3000} />

//         {/* תיבת איפוס סיסמה - תיפתח רק אם showReset=true */}
//         {showReset && <PasswordReset onClose={() => setShowReset(false)} />}
//       </div>
//     </div>
//   );
// }

// export default Login;
import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaEnvelope, FaLock } from "react-icons/fa";
import styles from "../css/Login.module.css";
import LoginPage from "./LoginPage";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../services/usersService";
import PasswordReset from "./PasswordReset";
const UserIcon = FaEnvelope as React.FC;
const UserIcon2 = FaLock as React.FC;
const EyeIcon = FaEye as React.FC;
const EyeSlashIcon = FaEyeSlash as React.FC;
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [showReset, setShowReset] = useState(false);
   const resetFields = () => {
    setEmail("");
    setPassword("");
    setEmailError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const loginSuccessful = await loginUser(email, password);
      if (loginSuccessful) {
        toast.success("Login successful!");
        setTimeout(() => {
          const s = localStorage.getItem('eventSharedUrl');
          if (s != null) {
            localStorage.removeItem('eventSharedUrl');
            navigate(s);
          } else {
            navigate('/events');
          }}, 1000);
      }
    } catch (error: any) {
      console.log(error)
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
    onClick={() => setShowReset(true)}
  >
    לחץ כאן
  </button>
</p>
{showReset && (
  <PasswordReset
    onClose={() => {
      setShowReset(false);
      resetFields(); // איפוס השדות כאן!
    }}
  />
)}
        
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
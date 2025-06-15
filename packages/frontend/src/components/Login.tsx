import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import 'react-toastify/dist/ReactToastify.css';
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);

    toast.success("Login successful!");
    setTimeout(() => {
      navigate("/events");
    }, 1000);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(!/\S+@\S+\.\S+/.test(value) ? "*Please enter a valid email address." : "");
  };

  const handleGoogleLogin = async (credentialResponse: any) => {
    if (credentialResponse.credential) {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("User from Google:", decoded);

      try {
        const res = await fetch("http://localhost:5000/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: credentialResponse.credential })
        });

        if (!res.ok) throw new Error("Server error");

        const data = await res.json();
        toast.success("Google Login successful!");
        setTimeout(() => {
          navigate("/events");
        }, 1000);
      } catch (err) {
        console.error("Google login failed:", err);
        toast.error("Google login failed");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-300 via-gray-300 to-gray-200 flex items-center justify-center">
      <div className="bg-gray shadow-xl rounded-2xl p-12 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-green-700 mb-6">Eventix</h1>
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                {React.createElement(FaEnvelope as unknown as React.FC)}
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={handleEmailChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>
            {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                {React.createElement(FaLock as unknown as React.FC)}
              </span>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
          >
            Login
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => {
              toast.error("Google login failed");
            }}
          />
        </div>

        <p className="mt-6 text-sm text-center text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            className="text-gray-600 hover:underline font-medium"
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

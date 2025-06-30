/**
 * useSignupForm custom hook
 * Handles all signup form logic: validation (with Yup), state, submission, and error handling.
 * Provides UX features like password strength, loading state, and navigation after success.
 * Exposes all necessary state and handlers to the SignupForm component.
 */
// import { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useNavigate } from "react-router-dom";
// import * as yup from "yup";
// import { registerUser } from "../../services/authService"; // ✅ שירות חדש

// const schema = yup.object().shape({
//   username: yup.string().required("נא להזין שם"),
//   email: yup.string().email("אימייל לא תקין").required("נא להזין אימייל"),
//   password: yup
//     .string()
//     .required("נא להזין סיסמה")
//     .min(8, "הסיסמה צריכה לכלול לפחות 8 תווים")
//     .matches(/[A-Z]/, "הסיסמה חייבת לכלול לפחות אות גדולה אחת")
//     .matches(/[^a-zA-Z0-9]/, "הסיסמה חייבת לכלול לפחות תו מיוחד אחד"),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref("password")], "הסיסמאות לא תואמות")
//     .required("נא לאשר את הסיסמה"),
//   language: yup.mixed<'he' | 'en'>().oneOf(['he', 'en']).required("יש לבחור שפה"),
// });

// export function useSignupForm() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const [passwordStrength, setPasswordStrength] = useState(0);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   const passwordValue = watch("password");
//   const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);

//   useEffect(() => {
//     if (!passwordValue) return setPasswordStrength(0);
//     let strength = 0;
//     if (passwordValue.length >= 8) strength++;
//     if (/[A-Z]/.test(passwordValue)) strength++;
//     if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
//     setPasswordStrength(strength);
//   }, [passwordValue]);

//   const onSubmit = async (data: any) => {
//     try {
//       setLoading(true);
//       setServerError("");

//       const payload = {
//         username: data.username,
//         email: data.email,
//         password: data.password,
//         language: data.language,
//       };

//       await registerUser(payload); // ✅ שימוש בשירות במקום fetch

//       alert("ההרשמה בוצעה בהצלחה!");
//       reset();
//       navigate("/");
//     } catch (error) {
//       setServerError(error instanceof Error ? error.message : String(error));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     register,
//     handleSubmit,
//     onSubmit,
//     errors,
//     showPassword,
//     setShowPassword,
//     loading,
//     serverError,
//     passwordValue,
//     passwordStrength
//   };
// }
// Updated useSignupForm.ts with dietary restrictions and profile image support
// This hook manages the signup form logic including validation, state handling and submission

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { registerUser } from "../../services/authService"; // your registration service
import { toast ,ToastContainer} from 'react-toastify';
// Define schema using Yup for validation
const schema = yup.object().shape({
  username: yup.string().required("נא להזין שם"),
  email: yup.string().email("אימייל לא תקין").required("נא להזין אימייל"),
  password: yup
    .string()
    .required("נא להזין סיסמה")
    .min(8, "הסיסמה צריכה לכלול לפחות 8 תווים")
    .matches(/[A-Z]/, "הסיסמה חייבת לכלול לפחות אות גדולה אחת")
    .matches(/[^a-zA-Z0-9]/, "הסיסמה חייבת לכלול לפחות תו מיוחד אחד"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "הסיסמאות לא תואמות")
    .required("נא לאשר את הסיסמה"),
  language: yup.mixed<'he' | 'en'>().oneOf(['he', 'en']).required("יש לבחור שפה"),
});

export function useSignupForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);

  // ✅ State for dietary restrictions
  const [selectedDietaryRestrictions, setSelectedDietaryRestrictions] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const passwordValue = watch("password");

  // Effect to calculate password strength
  useEffect(() => {
    if (!passwordValue) return setPasswordStrength(0);
    let strength = 0;
    if (passwordValue.length >= 8) strength++;
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
    setPasswordStrength(strength);
  }, [passwordValue]);

  // Handle form submission
  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setServerError("");

      const payload = {
        username: data.username,
        email: data.email.toLowerCase(), // ✅ email lowercase
        password: data.password,
        language: data.language,
        dietaryRestrictions: selectedDietaryRestrictions, // ✅ include dietary selection
      };

      await registerUser(payload); // your API service

      toast.success("ההרשמה בוצעה בהצלחה!");
       setTimeout(() => navigate("/events"), 1000);

     
      
    } catch (error) {
      setServerError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    showPassword,
    setShowPassword,
    loading,
    serverError,
    passwordValue,
    passwordStrength,
    selectedDietaryRestrictions,
    setSelectedDietaryRestrictions
  };

}


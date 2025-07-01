// import { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useNavigate } from "react-router-dom";
// import * as yup from "yup";
// import { registerUser } from "../../services/authService";
// import { toast } from 'react-toastify';
// import i18n from '../../i18n/i18n';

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
//   const [selectedDietaryRestrictions, setSelectedDietaryRestrictions] = useState<string[]>([]);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     setValue,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   const passwordValue = watch("password");

//   useEffect(() => {
//     if (!passwordValue) return setPasswordStrength(0);
//     let strength = 0;
//     if (passwordValue.length >= 8) strength++;
//     if (/[A-Z]/.test(passwordValue)) strength++;
//     if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
//     setPasswordStrength(strength);
//   }, [passwordValue]);

//   const setLanguage = (lang: "he" | "en") => {
//     setValue("language", lang);
//   };

//   const onSubmit = async (data: any) => {
//     try {
//       setLoading(true);
//       setServerError("");

//       const payload = {
//         username: data.username,
//         email: data.email.toLowerCase(),
//         password: data.password,
//         language: data.language,
//         dietaryRestrictions: selectedDietaryRestrictions,
//       };

//       await registerUser(payload);

//       toast.success(i18n.t("signupForm.google.success"));
//       setTimeout(() => {
//         const s = localStorage.getItem('eventShsredUrl');
//         if (s != null) {
//           localStorage.removeItem('eventShsredUrl');
//           navigate(s);
//         } else {
//           navigate('/events');
//         }
//       }, 2000);

//     } catch (error: any) {
//       console.log("🔥 שגיאה מהשרת:", error);

//       if (error.response) {
//         const status = error.response.status;
//         const serverMessage = error.response.data?.message || "";

//         if (status === 409 || serverMessage.toLowerCase().includes("already")) {
//           toast.error(i18n.t("signupForm.google.emailExists"));
//         } else if (status === 400 && serverMessage.toLowerCase().includes("password")) {
//           toast.error(i18n.t("signupForm.google.passwordInvalid"));
//         } else {
//           toast.error(i18n.t("signupForm.google.generalError"));
//         }

//       } else {
//         const message = error instanceof Error ? error.message : String(error);

//         if (message.toLowerCase().includes("user already exists")) {
//           toast.error(i18n.t("signupForm.google.emailExists"));
//         } else {
//           toast.error(i18n.t("signupForm.google.generalError"));
//         }

//         setServerError(message);
//       }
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
//     passwordStrength,
//     selectedDietaryRestrictions,
//     setSelectedDietaryRestrictions,
//     setLanguage,
//     watch
//   };
// }
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { registerUser } from "../../services/authService";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import i18n from '../../i18n/i18n';
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [selectedDietaryRestrictions, setSelectedDietaryRestrictions] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const passwordValue = watch("password");

  useEffect(() => {
    if (!passwordValue) return setPasswordStrength(0);
    let strength = 0;
    if (passwordValue.length >= 8) strength++;
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
    setPasswordStrength(strength);
  }, [passwordValue]);

  const setLanguage = (lang: "he" | "en") => {
    setValue("language", lang);
  };

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setServerError("");

      const payload = {
        username: data.username,
        email: data.email.toLowerCase(),
        password: data.password,
        language: data.language,
        dietaryRestrictions: selectedDietaryRestrictions,
      };

      await registerUser(payload);

      toast.success(t("signupForm.google.success"));
      setTimeout(() => {
        const s = localStorage.getItem('eventShsredUrl');
        if (s != null) {
          localStorage.removeItem('eventShsredUrl');
          navigate(s);
        } else {
          navigate('/events');
        }
      }, 2000);

    } catch (error: any) {
      console.log("🔥 שגיאה מהשרת:", error);

      if (error.response) {
        const status = error.response.status;
        const serverMessage = error.response.data?.message || "";

        if (status === 409 || serverMessage.toLowerCase().includes("already")) {
          toast.error(t("signupForm.google.emailExists"));
        } else if (status === 400 && serverMessage.toLowerCase().includes("password")) {
          toast.error(t("signupForm.google.passwordInvalid"));
        } else {
          toast.error(t("signupForm.google.generalError"));
        }

      } else {
        const message = error instanceof Error ? error.message : String(error);

        if (message.toLowerCase().includes("user already exists")) {
          toast.error(t("signupForm.google.emailExists"));
        } else {
          toast.error(t("signupForm.google.generalError"));
        }

        setServerError(message);
      }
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
    setSelectedDietaryRestrictions,
    setLanguage,
    watch
  };
}

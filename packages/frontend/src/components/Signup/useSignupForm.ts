// הוק מותאם לניהול טופס הרשמה: כולל אימות, סטייטים, שליחה לשרת והתחברות עם גוגל
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";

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

  useEffect(() => {
    if (!passwordValue) return setPasswordStrength(0);
    let strength = 0;
    if (passwordValue.length >= 8) strength++;
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
    setPasswordStrength(strength);
  }, [passwordValue]);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setServerError("");

      const payload = {
        username: data.username,
        email: data.email,
        password: data.password,
        language: data.language,
      };

      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3001/api";
      const registerEndpoint = `${apiUrl}/auth/register`;

      const response = await fetch(registerEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "שגיאה ברישום משתמש");
      }

      const result = await response.json();

      localStorage.setItem("authToken", result.token);
      localStorage.setItem("currentUser", JSON.stringify(result.user));

      alert("ההרשמה בוצעה בהצלחה!");
      reset();
      navigate("/");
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
    passwordStrength
  };
}

import React from "react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  TextField,
  Button,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Paper,
  InputAdornment
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";


// סכימת ולידציה עם Yup
const schema = yup.object().shape({
  username: yup.string().required("נא להזין שם"),
  email: yup.string().email("אימייל לא תקין").required("נא להזין אימייל"),
  password: yup
  .string()
  .required("יש להזין סיסמה")
  .min(8, "הסיסמה חייבת להכיל לפחות 8 תווים")
  .matches(/[A-Z]/, "הסיסמה חייבת להכיל לפחות אות גדולה אחת")
  .matches(/[a-z]/, "הסיסמה חייבת להכיל אות קטנה")
  .matches(/[0-9]/, "הסיסמה חייבת להכיל לפחות ספרה אחת")
  .matches(/[@$!%*?&]/, "הסיסמה חייבת להכיל לפחות תו מיוחד אחד"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "הסיסמאות לא תואמות")
    .required("נא לאשר את הסיסמה"),
  
});

// טיפוסים
type FormData = yup.InferType<typeof schema>;

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const onSubmit = async (data: FormData) => {
    try {
    const payload = {
      username: data.username,  // ודאי ששדה username קיים בטופס
      email: data.email,
      password: data.password,
    };

    const response = await fetch("http://localhost:3000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("שגיאה ברישום משתמש");
    }

    const result = await response.json();
    console.log("המשתמש נרשם בהצלחה:", result);
  } catch (error) {
    console.error("שגיאה:", error);
  }
};

  return (
    <Box dir="rtl" sx={{ maxWidth: 500, margin: "50px auto" }}>
      <Paper sx={{ p: 4 }} elevation={3}>
        <Typography variant="h5" align="center" gutterBottom>
          טופס הרשמה
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="שם"
            fullWidth
            margin="normal"
            {...register("username")}
            error={!!errors.username}
            helperText={errors.username?.message}
          />

          <TextField
            label="אימייל"
            type="email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="סיסמה"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={togglePasswordVisibility} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="אישור סיסמה"
            type="password"
            fullWidth
            margin="normal"
            {...register("confirmPassword")}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />

          

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            הרשמה
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

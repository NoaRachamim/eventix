
// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { GoogleLogin } from '@react-oauth/google';
// import { useNavigate } from "react-router-dom";
// import { Button, TextField, MenuItem, Paper, Typography, Box } from "@mui/material";
// import * as yup from "yup";
// import Visibility from "@mui/icons-material/Visibility";
// import VisibilityOff from "@mui/icons-material/VisibilityOff";
// import IconButton from "@mui/material/IconButton";
// import InputAdornment from "@mui/material/InputAdornment";

// // סכמת אימות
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

// type FormData = yup.InferType<typeof schema>;

// export default function SignupForm() {
//   const navigate = useNavigate();
//   const [googleUserData, setGoogleUserData] = useState<any>(null);
//   const [showPassword, setShowPassword] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormData>({
//     resolver: yupResolver(schema),
//   });

//   const handleGoogleSuccess = async (credentialResponse: any) => {
//     if (credentialResponse.credential) {
//       try {
//         const response = await fetch(`${process.env.REACT_APP_API_URL}/auth/google/register`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ token: credentialResponse.credential }),
//         });

//         if (response.status === 409) {
//           alert("האימייל כבר רשום. נא להתחבר.");
//           navigate("/login");
//           return;
//         }

//         if (!response.ok) throw new Error("Google registration failed");

//         const result = await response.json();

//         if (result.isNewUser) {
//           localStorage.setItem('authToken', result.token);
//           localStorage.setItem('currentUser', JSON.stringify(result.user));
//           navigate("/profile");
//         } else {
//           alert("המשתמש כבר קיים, מתבצע מעבר לדף התחברות");
//           navigate("/login");
//         }
//       } catch (error) {
//         console.error("Google registration error:", error);
//         alert("שגיאה בהתחברות עם גוגל");
//       }
//     }
//   };

//   const onSubmit = async (data: FormData) => {
//     try {
//       const payload = {
//         username: data.username,
//         email: data.email,
//         password: data.password,
//         language: data.language,
//       };

//       const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3001/api";
//       const registerEndpoint = `${apiUrl}/auth/register`;

//       const response = await fetch(registerEndpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || "שגיאה ברישום משתמש");
//       }

//       const result = await response.json();
//       console.log("המשתמש נרשם בהצלחה:", result.message);

//       localStorage.setItem('authToken', result.token);
//       localStorage.setItem('currentUser', JSON.stringify(result.user));

//       alert("ההרשמה בוצעה בהצלחה! הנך מחובר/ת.");
//       navigate('/profile');
//     } catch (error) {
//       console.error("שגיאה ברישום:", error);
//       alert(`שגיאה ברישום: ${error instanceof Error ? error.message : String(error)}`);
//     }
//   };

//   return (
//     <Box dir="rtl" sx={{ maxWidth: 500, margin: "50px auto" }}>
//       <Paper sx={{ p: 4 }} elevation={3}>
//         <Typography variant="h5" align="center" gutterBottom>
//           טופס הרשמה
//         </Typography>

//         <Box display="flex" justifyContent="center" mb={2}>
//           <GoogleLogin
//             onSuccess={handleGoogleSuccess}
//             onError={() => console.log("Google Registration Failed")}
//           />
//         </Box>

//         <form onSubmit={handleSubmit(onSubmit)}>
//           <TextField
//             label="שם"
//             fullWidth
//             margin="normal"
//             {...register("username")}
//             error={!!errors.username}
//             helperText={errors.username?.message}
//           />
//           <TextField
//             label="אימייל"
//             type="email"
//             fullWidth
//             margin="normal"
//             {...register("email")}
//             error={!!errors.email}
//             helperText={errors.email?.message}
//           />
//           <TextField
//             label="סיסמה"
//             type={showPassword ? "text" : "password"}
//             fullWidth
//             margin="normal"
//             {...register("password")}
//             error={!!errors.password}
//             helperText={errors.password?.message || "הסיסמה צריכה לכלול לפחות 8 תווים, אות גדולה ותו מיוחד"}
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <TextField
//             label="אישור סיסמה"
//             type="password"
//             fullWidth
//             margin="normal"
//             {...register("confirmPassword")}
//             error={!!errors.confirmPassword}
//             helperText={errors.confirmPassword?.message}
//             onPaste={(e) => e.preventDefault()}
//           />
//           <TextField
//             label="שפה"
//             select
//             fullWidth
//             margin="normal"
//             {...register("language")}
//             error={!!errors.language}
//             helperText={errors.language?.message}
//             defaultValue="he"
//           >
//             <MenuItem value="he">עברית</MenuItem>
//             <MenuItem value="en">English</MenuItem>
//           </TextField>

//           <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
//             הרשמה
//           </Button>
//         </form>
//       </Paper>
//     </Box>
//   );
// }


import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from "react-router-dom";
import {
  Button,
  TextField,
  MenuItem,
  Paper,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  LinearProgress,
  Alert
} from "@mui/material";
import * as yup from "yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

// סכמת אימות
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

type FormData = yup.InferType<typeof schema>;

export default function SignupForm() {
  const navigate = useNavigate();
  const [googleUserData, setGoogleUserData] = useState<any>(null);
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
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const passwordValue = watch("password");

  // עדכון חוזק סיסמה
  React.useEffect(() => {
    if (!passwordValue) return setPasswordStrength(0);
    let strength = 0;
    if (passwordValue.length >= 8) strength++;
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;
    setPasswordStrength(strength);
  }, [passwordValue]);

  const handleGoogleSuccess = async (credentialResponse: any) => {
    if (credentialResponse.credential) {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/auth/google/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: credentialResponse.credential }),
        });

        if (response.status === 409) {
          alert("האימייל כבר רשום. נא להתחבר.");
          navigate("/login");
          return;
        }

        if (!response.ok) throw new Error("Google registration failed");

        const result = await response.json();

        if (result.isNewUser) {
          localStorage.setItem('authToken', result.token);
          localStorage.setItem('currentUser', JSON.stringify(result.user));
          navigate("/");
        } else {
          alert("המשתמש כבר קיים, מתבצע מעבר לדף התחברות");
          navigate("/login");
        }
      } catch (error) {
        console.error("Google registration error:", error);
        alert("שגיאה בהתחברות עם גוגל");
      }
    }
  };

  const onSubmit = async (data: FormData) => {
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

      localStorage.setItem('authToken', result.token);
      localStorage.setItem('currentUser', JSON.stringify(result.user));

      alert("ההרשמה בוצעה בהצלחה! הנך מחובר/ת.");
      reset(); // ניקוי הטופס
      navigate('/');
    } catch (error) {
      console.error("שגיאה ברישום:", error);
      setServerError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box dir="rtl" sx={{ maxWidth: 500, margin: "50px auto" }}>
      <Paper sx={{ p: 4 }} elevation={3}>
        <Typography variant="h5" align="center" gutterBottom>
          טופס הרשמה
        </Typography>

        <Box display="flex" justifyContent="center" mb={2}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => console.log("Google Registration Failed")}
          />
        </Box>

        {serverError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {serverError}
          </Alert>
        )}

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
            helperText={errors.password?.message || "לפחות 8 תווים, אות גדולה ותו מיוחד"}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          {passwordValue && (
            <Box sx={{ mt: 1 }}>
              <LinearProgress
                variant="determinate"
                value={(passwordStrength / 3) * 100}
                sx={{
                  height: 8,
                  borderRadius: 5,
                  backgroundColor: "#eee",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: passwordStrength === 3 ? "green" : passwordStrength === 2 ? "orange" : "red",
                  },
                }}
              />
              <Typography variant="caption">
                חוזק סיסמה: {["חלשה", "בינונית", "חזקה"][passwordStrength - 1] || "חלשה"}
              </Typography>
            </Box>
          )}
          <TextField
            label="אישור סיסמה"
            type="password"
            fullWidth
            margin="normal"
            {...register("confirmPassword")}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            onPaste={(e) => e.preventDefault()}
          />
          <TextField
            label="שפה"
            select
            fullWidth
            margin="normal"
            {...register("language")}
            error={!!errors.language}
            helperText={errors.language?.message}
            defaultValue="he"
          >
            <MenuItem value="he">עברית</MenuItem>
            <MenuItem value="en">English</MenuItem>
          </TextField>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? "שולח..." : "הרשמה"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

// קומפוננטת הטופס הראשית, אחראית רק על מבנה ה־UI, ללא לוגיקת התחברות או טיפול בטפסים
import React from "react";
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
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { useSignupForm } from "./useSignupForm";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    onSubmit,
    loading,
    errors,
    serverError,
    showPassword,
    setShowPassword,
    passwordValue,
    passwordStrength
  } = useSignupForm();

  return (
    <Box dir="rtl" sx={{ maxWidth: 500, margin: "50px auto" }}>
      <Paper sx={{ p: 4 }} elevation={3}>
        <Typography variant="h5" align="center" gutterBottom>
          טופס הרשמה
        </Typography>

        <Box display="flex" justifyContent="center" mb={2}>
          <GoogleAuthButton />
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
          <PasswordStrengthMeter strength={passwordStrength} />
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

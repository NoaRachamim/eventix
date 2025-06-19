// קומפוננטה להצגת מד בר חוזק סיסמה לפי ערך חוזק מספרי
import React from "react";
import { Box, LinearProgress, Typography } from "@mui/material";

export function PasswordStrengthMeter({ strength }: { strength: number }) {
  if (!strength) return null;

  const colors = ["red", "orange", "green"];
  const labels = ["חלשה", "בינונית", "חזקה"];

  return (
    <Box sx={{ mt: 1 }}>
      <LinearProgress
        variant="determinate"
        value={(strength / 3) * 100}
        sx={{
          height: 8,
          borderRadius: 5,
          backgroundColor: "#eee",
          "& .MuiLinearProgress-bar": {
            backgroundColor: colors[strength - 1] || "red",
          },
        }}
      />
      <Typography variant="caption">
        חוזק סיסמה: {labels[strength - 1] || "חלשה"}
      </Typography>
    </Box>
  );
}

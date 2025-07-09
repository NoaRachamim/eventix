import React from "react";

/**
 * PasswordStrengthMeter component
 * Displays a visual indicator of password strength based on the calculated score.
 * Helps users choose a stronger password and improves signup UX.
 */

export function PasswordStrengthMeter({ strength }: { strength: number }) {
  if (!strength) return null;

  const colors = ["bg-red-500", "bg-orange-400", "bg-green-500"];
  const labels = ["חלשה", "בינונית", "חזקה"];

  const percentage = (strength / 3) * 100;

  return (
    <div className="mt-2">
      <div className="w-full h-2 bg-gray-200 rounded">
        <div
          className={`h-2 rounded transition-all duration-300 ${colors[strength - 1] || "bg-red-500"}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-xs mt-1 text-gray-700">חוזק סיסמה: {labels[strength - 1] || "חלשה"}</p>
    </div>
  );
}

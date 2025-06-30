import React, { useState } from "react";

import { useSignupForm } from "./useSignupForm";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";
import { EyeSlashIcon, EyeIcon } from '@heroicons/react/24/outline';
import DietaryRestrictionsList from "../Signup/DietaryRestrictionsLis"; // ✅ import the new component
import { GoogleAuthButton } from './GoogleAuthButton'; 
import { toast, ToastContainer } from "react-toastify";

import 'react-toastify/dist/ReactToastify.css';
/**
 * SignupForm component
 * Renders the registration form, handles user input, validation, and submission.
 * Integrates Google signup, dietary restrictions, and password strength meter.
 * Shows server and validation errors to the user, and provides good UX feedback.
 */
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
    passwordStrength,
    setSelectedDietaryRestrictions,
    selectedDietaryRestrictions
  } = useSignupForm();

  return (
    <div dir="rtl" className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-center mb-4">טופס הרשמה</h2>

      <div className="flex justify-center mb-4">
        <GoogleAuthButton />
      </div>

      {serverError && (
        <div className="mb-4 text-red-600 border border-red-400 bg-red-100 rounded p-2 text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Username Field */}
        <div>
          <label className="block mb-1 text-sm font-medium">שם</label>
          <input
            type="text"
            {...register("username")}
            className={`w-full border rounded px-3 py-2 text-sm ${errors.username ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.username && (
            <p className="text-xs text-red-500 mt-1">{errors.username.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-1 text-sm font-medium">אימייל</label>
          <input
            type="email"
            {...register("email")}
            className={`w-full border rounded px-3 py-2 text-sm ${errors.email ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block mb-1 text-sm font-medium">סיסמה</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className={`w-full border rounded px-3 py-2 text-sm pr-10 ${errors.password ? "border-red-500" : "border-gray-300"}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500"
            >
              {showPassword ? (
                <EyeSlashIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {errors.password?.message || "לפחות 8 תווים, אות גדולה ותו מיוחד"}
          </p>
        </div>

        {/* Password Strength */}
        <PasswordStrengthMeter strength={passwordStrength} />

        {/* Confirm Password */}
        <div>
          <label className="block mb-1 text-sm font-medium">אישור סיסמה</label>
          <input
            type="password"
            {...register("confirmPassword")}
            onPaste={(e) => e.preventDefault()}
            className={`w-full border rounded px-3 py-2 text-sm ${errors.confirmPassword ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Language Select */}
        <div>
          <label className="block mb-1 text-sm font-medium">שפה</label>
          <select
            {...register("language")}
            defaultValue="he"
            className={`w-full border rounded px-3 py-2 text-sm ${errors.language ? "border-red-500" : "border-gray-300"}`}
          >
            <option value="he">עברית</option>
            <option value="en">English</option>
          </select>
          {errors.language && (
            <p className="text-xs text-red-500 mt-1">{errors.language.message}</p>
          )}
        </div>

        {/* ✅ Dietary Restrictions List */}
        <DietaryRestrictionsList
          selected={selectedDietaryRestrictions}
          onChange={setSelectedDietaryRestrictions}
        />

        {/* Submit Button with loading state */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading && (
            <span className="inline-block w-4 h-4 border-2 border-white border-t-blue-400 rounded-full animate-spin"></span>
          )}
          {loading ? "שולח..." : "הרשמה"}
        </button>
      </form>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

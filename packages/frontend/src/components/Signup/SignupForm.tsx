// import React from "react";
// import { useSignupForm } from "./useSignupForm";
// import { PasswordStrengthMeter } from "./PasswordStrengthMeter";
// import { EyeSlashIcon, EyeIcon } from '@heroicons/react/24/outline';
// import DietaryRestrictionsList from "../Signup/DietaryRestrictionsLis";
// import { GoogleAuthButton } from './GoogleAuthButton';
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// export default function SignupForm() {
//   const {
//     register,
//     handleSubmit,
//     onSubmit,
//     loading,
//     errors,
//     serverError,
//     showPassword,
//     setShowPassword,
//     passwordStrength,
//     setSelectedDietaryRestrictions,
//     selectedDietaryRestrictions,
//     setLanguage,
//     watch
//   } = useSignupForm();

//   return (
//     <div dir="rtl" className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow-md">
//       <h2 className="text-2xl font-semibold text-center mb-4">טופס הרשמה</h2>

//       <div className="flex justify-center mb-4">
//         <GoogleAuthButton />
//       </div>

//       {serverError && (
//         <div className="mb-4 text-red-600 border border-red-400 bg-red-100 rounded p-2 text-sm">
//           {serverError}
//         </div>
//       )}

//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//         {/* Username */}
//         <div>
//           <label className="block mb-1 text-sm font-medium">שם</label>
//           <input
//             type="text"
//             {...register("username")}
//             className={`w-full border rounded px-3 py-2 text-sm ${errors.username ? "border-red-500" : "border-gray-300"}`}
//           />
//           {errors.username && (
//             <p className="text-xs text-red-500 mt-1">{errors.username.message}</p>
//           )}
//         </div>

//         {/* Email */}
//         <div>
//           <label className="block mb-1 text-sm font-medium">אימייל</label>
//           <input
//             type="email"
//             {...register("email")}
//             className={`w-full border rounded px-3 py-2 text-sm ${errors.email ? "border-red-500" : "border-gray-300"}`}
//           />
//           {errors.email && (
//             <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
//           )}
//         </div>

//         {/* Password */}
//         <div>
//           <label className="block mb-1 text-sm font-medium">סיסמה</label>
//           <div className="relative">
//             <input
//               type={showPassword ? "text" : "password"}
//               {...register("password")}
//               className={`w-full border rounded px-3 py-2 text-sm pr-10 ${errors.password ? "border-red-500" : "border-gray-300"}`}
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500"
//             >
//               {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//             </button>
//           </div>
//           <p className="text-xs text-gray-500 mt-1">
//             {errors.password?.message || "לפחות 8 תווים, אות גדולה ותו מיוחד"}
//           </p>
//         </div>

//         <PasswordStrengthMeter strength={passwordStrength} />

//         {/* Confirm Password */}
//         <div>
//           <label className="block mb-1 text-sm font-medium">אישור סיסמה</label>
//           <input
//             type="password"
//             {...register("confirmPassword")}
//             onPaste={(e) => e.preventDefault()}
//             className={`w-full border rounded px-3 py-2 text-sm ${errors.confirmPassword ? "border-red-500" : "border-gray-300"}`}
//           />
//           {errors.confirmPassword && (
//             <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
//           )}
//         </div>

//         {/* Language Toggle Switch */}
//         <div className="text-center my-4">
//           <label className="block mb-2 text-base font-semibold">שפה</label>
//           <div className="inline-flex bg-gray-200 rounded-full p-1 transition-all shadow-md">
//             <button
//               type="button"
//               onClick={() => setLanguage("he")}
//               className={`px-6 py-2 rounded-full text-base font-medium transition-all ${watch("language") === "he" ? "bg-blue-600 text-white" : "text-gray-600"
//                 }`}
//             >
//               HE
//             </button>
//             <button
//               type="button"
//               onClick={() => setLanguage("en")}
//               className={`px-6 py-2 rounded-full text-base font-medium transition-all ${watch("language") === "en" ? "bg-blue-600 text-white" : "text-gray-600"
//                 }`}
//             >
//               EN
//             </button>
//           </div>
//           <input type="hidden" {...register("language")} />
//           {errors.language && (
//             <p className="text-xs text-red-500 mt-1">{errors.language.message}</p>
//           )}
//         </div>


//         {/* Dietary Restrictions */}
//         <DietaryRestrictionsList
//           selected={selectedDietaryRestrictions}
//           onChange={setSelectedDietaryRestrictions}
//         />

//         {/* Submit */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
//           disabled={loading}
//         >
//           {loading && (
//             <span className="inline-block w-4 h-4 border-2 border-white border-t-blue-400 rounded-full animate-spin"></span>
//           )}
//           {loading ? "שולח..." : "הרשמה"}
//         </button>
//       </form>
//       <ToastContainer position="top-center" autoClose={3000} />
//     </div>
//   );
// }
import React from "react";
import { useSignupForm } from "./useSignupForm";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";
import { EyeSlashIcon, EyeIcon } from '@heroicons/react/24/outline';
import DietaryRestrictionsList from "../Signup/DietaryRestrictionsLis";
import { GoogleAuthButton } from './GoogleAuthButton';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import styles from '../../css/Login.module.css';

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
    selectedDietaryRestrictions,
    setLanguage,
    watch
  } = useSignupForm();

  return (
    <div dir="rtl" className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>טופס הרשמה</h2>

        <div className="flex justify-center mb-4">
          <GoogleAuthButton />
        </div>

        {serverError && (
          <div className="mb-4 text-red-600 border border-red-400 bg-red-100 rounded p-2 text-sm">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          {/* Username */}
          <div>
            <label className={styles.label}>שם</label>
            <input
              type="text"
              {...register("username")}
              className={`${styles.input} ${errors.username ? styles.errorText : ""}`}
            />
            {errors.username && (
              <p className={styles.errorText}>{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className={styles.label}>אימייל</label>
            <input
              type="email"
              {...register("email")}
              className={`${styles.input} ${errors.email ? styles.errorText : ""}`}
            />
            {errors.email && (
              <p className={styles.errorText}>{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className={styles.label}>סיסמה</label>
            <div className={styles.inputWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className={`${styles.input} ${errors.password ? styles.errorText : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.icon}
              >
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {errors.password?.message || "לפחות 8 תווים, אות גדולה ותו מיוחד"}
            </p>
          </div>

          <PasswordStrengthMeter strength={passwordStrength} />

          {/* Confirm Password */}
          <div>
            <label className={styles.label}>אישור סיסמה</label>
            <input
              type="password"
              {...register("confirmPassword")}
              onPaste={(e) => e.preventDefault()}
              className={`${styles.input} ${errors.confirmPassword ? styles.errorText : ""}`}
            />
            {errors.confirmPassword && (
              <p className={styles.errorText}>{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Language Toggle Switch */}
          <div className="text-center my-4">
            <label className="block mb-2 text-base font-semibold">שפה</label>
            <div className="inline-flex bg-gray-200 rounded-full p-1 transition-all shadow-md">
              <button
                type="button"
                onClick={() => setLanguage("he")}
                className={`px-6 py-2 rounded-full text-base font-medium transition-all ${watch("language") === "he" ? "bg-green-600 text-white" : "text-gray-600"}`}
              >
                HE
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-6 py-2 rounded-full text-base font-medium transition-all ${watch("language") === "en" ? "bg-green-600 text-white" : "text-gray-600"}`}
              >
                EN
              </button>
            </div>
            <input type="hidden" {...register("language" as const)} />
            {errors.language && (
              <p className={styles.errorText}>{errors.language.message}</p>
            )}
          </div>

          {/* Dietary Restrictions */}
          <div className="mt-4">
            <DietaryRestrictionsList
              selected={selectedDietaryRestrictions}
              onChange={setSelectedDietaryRestrictions}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading && (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-green-400 rounded-full animate-spin"></span>
            )}
            {loading ? "שולח..." : "הרשמה"}
          </button>
        </form>
        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </div>
  );
}

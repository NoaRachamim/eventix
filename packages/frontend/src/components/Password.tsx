// import React, { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
// import { fetchAuthenticatedUser } from '../services/usersService'; // עדכן את הנתיב
// import '../css/Profile.module.css'; // ייבוא קובץ CSS מותאם אישית

// function ChangePassword() {
//     const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//     const [showNewPassword, setShowNewPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [currentPassword, setCurrentPassword] = useState('');
//     const [newPassword, setNewPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const [isPromptOpen, setIsPromptOpen] = useState(true); // שינוי ל-true

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         // Basic validation
//         if (!currentPassword || !newPassword || !confirmPassword) {
//             setError('All fields are required.');
//             return;
//         }
//         if (newPassword !== confirmPassword) {
//             setError('New passwords do not match.');
//             return;
//         }
//         if (newPassword.length < 6) {
//             setError('New password must be at least 6 characters long.');
//             return;
//         }

//         try {
//             const user = await fetchAuthenticatedUser(); // קבל את המשתמש המורשה

//             const response = await fetch("http://localhost:3000/api/users/changePassword", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({ 
//                     userId: user.id, // שלח את ה-userId
//                     oldPassword: currentPassword, 
//                     newPassword : newPassword
//                 })
//             });
//             const data = await response.json();
//             if (response.ok && data.success) {
//                 setSuccess('Password changed successfully!');
//                 toast.success("Password changed successfully!");
//             } else {
//                 setError(data.error || "Password change failed");
//                 toast.error(data.error || "Password change failed");
//             }
//         } catch (error) {
//             console.error("Error changing password:", error);
//             setError("Something went wrong");
//             toast.error("Something went wrong");
//         }

//         // Reset fields
//         setCurrentPassword('');
//         setNewPassword('');
//         setConfirmPassword('');
//     };

//     const closePrompt = () => {
//         setIsPromptOpen(false);
//     };

//     return (
//         <>
//             {isPromptOpen && (
//                 <div className="min-h-screen bg-gradient-to-tr from-gray-300 via-gray-300 to-gray-200 flex items-center justify-center">
//                     <div className="bg-white shadow-xl rounded-2xl p-12 w-full max-w-md">
//                         <h1 className="text-4xl font-bold text-center text-green-700 mb-6">Change Password</h1>
//                         {error && <p className="text-red-500 text-center">{error}</p>}
//                         {success && <p className="text-green-500 text-center">{success}</p>}
//                         <form onSubmit={handleSubmit} className="space-y-5">
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700">Current Password</label>
//                                 <div className="relative mt-1">
//                                     <input
//                                         type={showCurrentPassword ? "text" : "password"}
//                                         value={currentPassword}
//                                         onChange={(e) => setCurrentPassword(e.target.value)}
//                                         className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
//                                         required
//                                     />
//                                     {currentPassword && (
//                                         <button
//                                             type="button"
//                                             onClick={() => setShowCurrentPassword(!showCurrentPassword)}
//                                             className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                         >
//                                             {showCurrentPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                         </button>
//                                     )}
//                                 </div>
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700">New Password</label>
//                                 <div className="relative mt-1">
//                                     <input
//                                         type={showNewPassword ? "text" : "password"}
//                                         value={newPassword}
//                                         onChange={(e) => setNewPassword(e.target.value)}
//                                         className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
//                                         required
//                                     />
//                                     {newPassword && (
//                                         <button
//                                             type="button"
//                                             onClick={() => setShowNewPassword(!showNewPassword)}
//                                             className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                         >
//                                             {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                         </button>
//                                     )}
//                                 </div>
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
//                                 <div className="relative mt-1">
//                                     <input
//                                         type={showConfirmPassword ? "text" : "password"}
//                                         value={confirmPassword}
//                                         onChange={(e) => setConfirmPassword(e.target.value)}
//                                         className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
//                                         required
//                                         onPaste={(e) => e.preventDefault()} 
//                                     />
//                                     {confirmPassword && (
//                                         <button
//                                             type="button"
//                                             onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                                             className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                         >
//                                             {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                         </button>
//                                     )}
//                                 </div>
//                             </div>
//                             <button
//                                 type="submit"
//                                 className="w-full bg-green-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
//                             >
//                                 Change Password
//                             </button>
//                         </form>
//                         <button onClick={closePrompt} className="mt-4 text-red-500">
//                             Close
//                         </button>
//                     </div>
//                 </div>
//             )}
//             <ToastContainer position="top-center" autoClose={3000} />
//         </>
//     );
// }

// export default ChangePassword;
// import React, { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
// import { fetchAuthenticatedUser } from '../services/usersService';
// import { useTranslation } from 'react-i18next';
// import { changePassword } from "../services/usersService";

// function ChangePasswordPrompt({ onClose }: { onClose: () => void }) {
// const { t }: { t: (key: string) => string } = useTranslation();
//     const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//     const [showNewPassword, setShowNewPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [currentPassword, setCurrentPassword] = useState('');
//     const [newPassword, setNewPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         // Basic validation
//         if (!currentPassword || !newPassword || !confirmPassword) {
//             setError(t('error.all_fields_required'));
//             return;
//         }
//         if (newPassword !== confirmPassword) {
//             setError(t('error.passwords_do_not_match'));
//             return;
//         }
//         if (newPassword.length < 6) {
//             setError(t('error.password_too_short'));
//             return;
//         }

//         try {
//             const user = await fetchAuthenticatedUser();

//             // const response = await fetch("http://localhost:3000/api/users/changePassword", {
//             //     method: "POST",
//             //     headers: {
//             //         "Content-Type": "application/json"
//             //     },
//             //     body: JSON.stringify({
//             //         userId: user.id,
//             //         oldPassword: currentPassword,
//             //         newPassword: newPassword
//             //     })
//             // });

//             const response = await changePassword(user.id, currentPassword, newPassword);
//             if (response) {
//                 setSuccess(t('success.password_changed'));
//                 toast.success(t('success.password_changed'));
//                 onClose();
//              }
//             //  else {
//             //     setError(data.error || t('error.password_change_failed'));
//             //     toast.error(data.error || t('error.password_change_failed'));
//             // }
//         } catch (error) {
//             console.error("Error changing password:", error);
//             setError(t('error.something_went_wrong'));
//             toast.error(t('error.something_went_wrong'));
//         }

//         // Reset fields
//         setCurrentPassword('');
//         setNewPassword('');
//         setConfirmPassword('');
//     };

//     return (
//         <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white shadow-xl rounded-2xl p-12 w-full max-w-md">
//                 <h1 className="text-4xl font-bold text-center text-green-700 mb-6">{t('ChangePassword.title')}</h1>
//                 {error && <p className="text-red-500 text-center">{error}</p>}
//                 {success && <p className="text-green-500 text-center">{success}</p>}
//                 <form onSubmit={handleSubmit} className="space-y-5">
//                     <div>
//                         <label htmlFor="currentPassword" className="block text-gray-700 font-semibold mb-2">{t('ChangePassword.currentPassword')}</label>
//                         <div className="relative">
//                             <input
//                                 type={showCurrentPassword ? "text" : "password"}
//                                 id="currentPassword"
//                                 value={currentPassword}
//                                 onChange={(e) => setCurrentPassword(e.target.value)}
//                                 className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                             />
//                             {currentPassword && (
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowCurrentPassword(!showCurrentPassword)}
//                                     className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                 >
//                                     {showCurrentPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                     <div>
//                         <label htmlFor="newPassword" className="block text-gray-700 font-semibold mb-2">{t('ChangePassword.newPassword')}</label>
//                         <div className="relative">
//                             <input
//                                 type={showNewPassword ? "text" : "password"}
//                                 id="newPassword"
//                                 value={newPassword}
//                                 onChange={(e) => setNewPassword(e.target.value)}
//                                 className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                             />
//                             {newPassword && (
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowNewPassword(!showNewPassword)}
//                                     className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                 >
//                                     {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                     <div>
//                         <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2">{t('ChangePassword.confirmPassword')}</label>
//                         <div className="relative">
//                             <input
//                                 type={showConfirmPassword ? "text" : "password"}
//                                 id="confirmPassword"
//                                 value={confirmPassword}
//                                 onChange={(e) => setConfirmPassword(e.target.value)}
//                                 className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                             />
//                             {confirmPassword && (
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                                     className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
//                                 >
//                                     {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                     <button
//                         type="submit"
//                         className="w-full bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
//                     >
//                         {t('ChangePassword.changeButton')}
//                     </button>
//                 </form>
//                 <button onClick={onClose} className="mt-4 text-red-500">
//                     {t('ChangePassword.closeButton')}
//                 </button>
//             </div>
//         </div>
//     );
// }

// export default ChangePasswordPrompt;

import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import styles from "../css/Login.module.css";
import { fetchAuthenticatedUser } from '../services/usersService';
import { useTranslation } from 'react-i18next';
import { changePassword } from "../services/usersService";

function ChangePasswordPrompt({ onClose }: { onClose: () => void }) {
    const { t, i18n } = useTranslation();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // RTL/LTR
    const isRTL = i18n.language === 'he';
    const dir = isRTL ? "rtl" : "ltr";

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError(t('error.all_fields_required'));
            return;
        }
        if (newPassword !== confirmPassword) {
            setError(t('error.passwords_do_not_match'));
            return;
        }
        if (newPassword.length < 6) {
            setError(t('error.password_too_short'));
            return;
        }

        try {
            const user = await fetchAuthenticatedUser();
            const response = await changePassword(user.id, currentPassword, newPassword);
            if (response) {
                setSuccess(t('success.password_changed'));
                toast.success(t('success.password_changed'));
                setTimeout(() => {
                    setSuccess('');
                    onClose();
                }, 1800);
            }
        } catch (error) {
            setError(t('error.current_password_incorrect'));
            toast.error(t('error.current_password_incorrect'));
        }

        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div
            dir={dir}
            className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50"
        >
            <div
                className={styles.card}
                style={{
                    textAlign: "center",
                    width: "340px",
                    maxWidth: "90vw",
                    padding: "2.5rem 1.5rem",
                }}
            >
                <h1 className={styles.title} style={{ textAlign: "center" }}>{t('ChangePassword.title')}</h1>
                {error && <p className={styles.errorText} style={{ textAlign: "center" }}>{error}</p>}
                {success && <p className={styles.successText} style={{ textAlign: "center" }}>{success}</p>}
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div>
                        <label htmlFor="currentPassword" className={styles.label} style={{ display: "block", textAlign: "center" }}>
                            {t('ChangePassword.currentPassword')}
                        </label>
                        <div className={styles.inputWrapper} style={{ position: "relative" }}>
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                id="currentPassword"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                required
                                className={styles.input}
                            />
                            <span
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                style={{
                                    position: "absolute",
                                    [isRTL ? "left" : "right"]: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    cursor: "pointer",
                                    color: "#888"
                                }}
                            >
                                {showCurrentPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                            </span>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="newPassword" className={styles.label} style={{ display: "block", textAlign: "center" }}>
                            {t('ChangePassword.newPassword')}
                        </label>
                        <div className={styles.inputWrapper} style={{ position: "relative" }}>
                            <input
                                type={showNewPassword ? "text" : "password"}
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                className={styles.input}
                            />
                            <span
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                style={{
                                    position: "absolute",
                                    [isRTL ? "left" : "right"]: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    cursor: "pointer",
                                    color: "#888"
                                }}
                            >
                                {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                            </span>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className={styles.label} style={{ display: "block", textAlign: "center" }}>
                            {t('ChangePassword.confirmPassword')}
                        </label>
                        <div className={styles.inputWrapper} style={{ position: "relative" }}>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className={styles.input}
                                onPaste={e => e.preventDefault()}
                            />
                            <span
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={{
                                    position: "absolute",
                                    [isRTL ? "left" : "right"]: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    cursor: "pointer",
                                    color: "#888"
                                }}
                            >
                                {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                            </span>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className={styles.submitButton}
                        disabled={!currentPassword || !newPassword || !confirmPassword}
                    >
                        {t('ChangePassword.changeButton')}
                    </button>
                </form>
                <button
                    type="button"
                    className={styles.linkButton}
                    onClick={onClose}
                    style={{ marginTop: "1rem", color: "red", textAlign: "center" }}
                >
                    {t('ChangePassword.closeButton')}
                </button>
                <ToastContainer position="top-center" autoClose={3000} />
            </div>
        </div>
    );
}

export default ChangePasswordPrompt;
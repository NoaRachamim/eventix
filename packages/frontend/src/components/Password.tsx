import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { fetchAuthenticatedUser } from '../services/usersService'; // עדכן את הנתיב
function ChangePassword() {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isPromptOpen, setIsPromptOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Basic validation
        if (!currentPassword || !newPassword || !confirmPassword) {
            setError('All fields are required.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('New passwords do not match.');
            return;
        }
        if (newPassword.length < 6) {
            setError('New password must be at least 6 characters long.');
            return;
        }

        try {
            const user = await fetchAuthenticatedUser(); // קבל את המשתמש המורשה

            const response = await fetch("http://localhost:3000/api/users/changePassword", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    userId: user.id, // שלח את ה-userId
                    oldPassword: currentPassword, 
                    newPassword : newPassword
                })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setSuccess('Password changed successfully!');
                toast.success("Password changed successfully!");
            } else {
                setError(data.error || "Password change failed");
                toast.error(data.error || "Password change failed");
            }
        } catch (error) {
            console.error("Error changing password:", error);
            setError("Something went wrong");
            toast.error("Something went wrong");
        }

        // Reset fields
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const openPrompt = () => {
        setIsPromptOpen(true);
    };

    const closePrompt = () => {
        setIsPromptOpen(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-tr from-gray-300 via-gray-300 to-gray-200 flex items-center justify-center">
            <div className="bg-white shadow-xl rounded-2xl p-12 w-full max-w-md">
                <h1 className="text-4xl font-bold text-center text-green-700 mb-6">Change Password</h1>
                {!isPromptOpen && (
                    <button onClick={openPrompt} className="w-full bg-green-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md mb-4">
                        Open Change Password
                    </button>
                )}
                {isPromptOpen && (
                    <>
                        {error && <p className="text-red-500 text-center">{error}</p>}
                        {success && <p className="text-green-500 text-center">{success}</p>}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Current Password</label>
                                <div className="relative mt-1">
                                    <input
                                        type={showCurrentPassword ? "text" : "password"}
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
                                        required
                                    />
                                    {currentPassword && (
                                        <button
                                            type="button"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
                                        >
                                            {showCurrentPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">New Password</label>
                                <div className="relative mt-1">
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
                                        required
                                    />
                                    {newPassword && (
                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
                                        >
                                            {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                                <div className="relative mt-1">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none"
                                        required
                                        onPaste={(e) => e.preventDefault()} 
                                    />
                                    {confirmPassword && (
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 items-center px-3 text-gray-500"
                                        >
                                            {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                        </button>
                                    )}
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
                            >
                                Change Password
                            </button>
                        </form>
                        <button onClick={closePrompt} className="mt-4 text-red-500">
                            Close
                        </button>
                    </>
                )}
            </div>
            <ToastContainer position="top-center" autoClose={3000} />
        </div>
    );
}

export default ChangePassword;

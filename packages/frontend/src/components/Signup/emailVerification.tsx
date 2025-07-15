import React, { useState } from "react";
import { motion } from "framer-motion";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchAuthenticatedUser, sendVerificationCode, verifyCode } from "../../services/usersService"; // פונקציה לקבלת משתמש מחובר
import { toast, ToastContainer } from "react-toastify";
import styles from '../../css/Login.module.css'; // ודאי שקיים
// import { sendVerificationCode, verifyCode } from "../../services/usersService"; // פונקציות לשליחת קוד ואימות

export default function AccountVerification() {
    const navigate = useNavigate();
    const [code, setCode] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isSend, setIsSend] = useState(false);

    const handleSendCode = async () => {
        const user = await fetchAuthenticatedUser();

        const email = user.email; // קבלת האימייל מהמשתמש המחובר
        if (!email) {
            toast.error("לא ניתן לשלוח קוד אימות ללא אימייל");
            return;
        }
        setIsSending(true); // ← הפעלת הספינר
        try {
            const response = await sendVerificationCode(email);
            if (response !== false) {
                toast.success("קוד האימות נשלח בהצלחה!");
            }
        } catch (error: any) {
            toast.error( "שגיאה בשליחת המייל, בדוק אם המייל תקין");
        } finally {
            setIsSending(false); // ← כיבוי הספינר
        }
    };

    // אימות הקוד
    const handleVerifyCode = async () => {
        if (isSend) return; // חסום לחיצות נוספות

        setIsSend(true); // חסום את הכפתור
        setTimeout(() => setIsSend(false), 10000);
        if (!code) {
            toast.error("יש להזין קוד אימות");
            return;
        }
        setIsVerifying(true); // ← הפעלת הספינר
        try {
            const user = await fetchAuthenticatedUser();
            const email = user.email;
            const response = await verifyCode(email, code);
            if (response) {
                toast.success("הקוד אומת בהצלחה, החשבון נשמר!");
                setTimeout(() => {
                    navigate("/events");
                }, 5000);

            } else {
                toast.error("אימות הקוד נכשל, נסה שנית");
            }
        } catch (error: any) {
            toast.error("אימות הקוד נכשל, נסה שנית");
        } finally {
            setIsVerifying(false); // ← כיבוי הספינר
        }
    };

    return (
        <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`${styles.container} flex flex-col items-center justify-center min-h-[60vh]`}
            dir="rtl"
        >
            <div className={styles.card} style={{ maxWidth: 400, width: "100%" }}>
                <h2 className="text-2xl text-green-700 font-bold text-center mb-8">אימות חשבון</h2>

                {/* כפתור שליחת קוד */}
                <button
                    onClick={handleSendCode}
                    className="w-full flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mb-6"
                    disabled={isSending}
                >
                    {isSending && <span className="inline-block w-4 h-4 border-2 border-white border-t-green-400 rounded-full animate-spin"></span>}
                    שליחת קוד אימות לאימייל
                </button>

                {/* שדה קוד (כמו EditableField) */}
                <div className="bg-gray-100 rounded-xl p-4 mb-4 shadow-sm w-full">
                    <label className="block font-semibold mb-2 text-gray-800">קוד אימות</label>
                    <input
                        type="text"
                        value={code}
                        onChange={e => setCode(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="הכנס/י קוד שקיבלת במייל"
                    />
                </div>

                {/* כפתור אימות */}
                <button
                    onClick={handleVerifyCode}
                    className="w-full flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
                    disabled={isVerifying}
                >
                    <Save size={20} />
                    {isVerifying ? "מאמת..." : "אימות הקוד"}
                </button>
            </div>
            <ToastContainer position="top-center" autoClose={3000} />
        </motion.div>
    );
};


import { GoogleOAuthProvider } from "@react-oauth/google";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, RefreshCw, Save, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaCamera, FaLock, FaTrash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc"
import { FiLogOut } from 'react-icons/fi';
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from 'sweetalert2';
import { fetchDietaryRestrictions } from "../services/apiServices";
import { set } from "react-hook-form";
import { updateUser } from "../services/usersService";
import { getUserDietaryRestrictions } from "../services/usersService";
import { removeProfileImage } from "../services/usersService";
import { FaUserCircle } from 'react-icons/fa';
import NotificationPreferencesComponent from "./NotificationPreferences";

const GoogleIcon = FcGoogle as unknown as React.FC;
import { useAuth } from '../context/AuothContext';
import { deleteAccount, fetchAuthenticatedUser, sendAccountDeletedEmail, unlinkGoogleAccount, updateUser } from "../services/usersService"; // הוסיפי ייבוא
import DietaryRestrictionsList from "./DietaryRestrictionsList";
import LinkGoogleAccount from "./LinkGoogleAccount";
import ChangePassword from "./Password";


const LockIcon = FaLock as unknown as React.FC;
const TrashIcon = FaTrash as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
const LogoutIcon = FiLogOut as unknown as React.FC;
const RefreshCwIcon = RefreshCw as unknown as React.FC;
const UserIcon = FaUserCircle as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

function EditableField({
  label,
  value,
  onChange,
  onValidate,
  isTextarea = false,
  isSelect = false,
  options = [],
  error = "",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  onValidate: (val: string) => void;
  isTextarea?: boolean;
  isSelect?: boolean;
  options?: { value: string; label: string }[];
  error?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => {
    setTempValue(value); // אם הערך החיצוני משתנה – נעדכן גם כאן
  }, [value]);

  const handleCancel = () => {
    setTempValue(value); // מחזיר למה שהיה
    onValidate(value);   // מנקה שגיאה אם הייתה
    setIsEditing(false);
  };

  const handleInputChange = (val: string) => {
    setTempValue(val);     // שינוי מקומי בלבד
    onValidate(val);       // מבצעת ולידציה חיה
  };

  const handleSave = () => {
    onChange(tempValue);   // עכשיו מעדכן את ההורה
    setIsEditing(false);
  };

  return (
    <div className="bg-gray-100 rounded-xl p-4 mb-4 shadow-sm w-full">
      <label className="block font-semibold mb-2 text-gray-800">{label}</label>
      <AnimatePresence mode="wait" initial={false}>
        {!isEditing ? (
          <motion.div
            key="view"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="flex justify-between items-center"
          >
            <span className="text-gray-700">
              {isSelect
                ? options.find((opt) => opt.value === value)?.label || value
                : value || "לא הוזן עדיין"}
            </span>
            <Pencil
              className="text-green-700 hover:text-green-800 cursor-pointer"
              onClick={() => setIsEditing(true)}
              size={18}
            />
          </motion.div>
        ) : (
          <motion.div
            key="edit"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {isTextarea ? (
              <textarea
                value={tempValue}
                onChange={(e) => handleInputChange(e.target.value)}
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ) : isSelect ? (
              <select
                value={tempValue}
                onChange={(e) => handleInputChange(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={tempValue}
                onChange={(e) => handleInputChange(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            )}

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <div className="flex justify-end gap-2">
              <div className="flex justify-end">
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Profile({ embedded = false, onImageChange }: { embedded?: boolean; onImageChange?: (img: string) => void; }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState("he");
  const [nameError, setNameError] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [showImageSavedModal, setShowImageSavedModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [image, setImage] = useState<string>("https://i.imgur.com/abc123.jpg");
  const [allDietaryOptions, setAllDietaryOptions] = useState<DietaryOption[]>([]);
  const { logout, isAuthenticated } = useAuth();
  interface DietaryOption {
    id: string;
    name: string;
  }
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [googleId, setGoogleId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [password, setPassword] = useState<string | null>(null);

  function hexToString(hex: string): string {
    if (hex.startsWith('\\x')) {
      hex = hex.slice(2);
    }
    let str = '';
    for (let i = 0; i < hex.length; i += 2) {
      str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return str;
  }

  useEffect(() => {
    async function loadUser() {
      try {
        const userData = await fetchAuthenticatedUser();
        console.log("userData טועןטיהעחבה", userData);
        setUserId(userData.id || null);
        setName(userData.name || "");
        setEmail(userData.email || "");
        setLanguage(userData.language || "he");
        let imageUrl = userData.imageUrl || "";
        if (imageUrl && (imageUrl.startsWith('\\x') || /^[0-9a-f]+$/i.test(imageUrl.replace(/\\x/g, '')))) {
          imageUrl = hexToString(imageUrl);
        }
        setImage(imageUrl);

        // שליפת כל האפשרויות מהשרת (כולל ID)
        const allOptions = await fetchDietaryRestrictions(); // מחזיר [{id, name}]
        setAllDietaryOptions(allOptions);

        // שליפת ההעדפות של המשתמש לפי שם
        const userRestrictions = await getUserDietaryRestrictions(userData.id);
        // ✅ גישה נכונה למערך בתוך האובייקט // [{ name: "kosher" }, ...]
        console.log("userRestrictions", userRestrictions);

        // הפקת IDs שמתאימים לשמות
        const matchedIds = allOptions
          .filter(opt => userRestrictions.some(ur => ur.name === opt.name))
          .map(opt => opt.id);
        console.log("matchedIds", matchedIds);


        setDietaryRestrictions(matchedIds); // ← שמירה של IDs
        setGoogleId(userData.googleId || null);

        // const allOptions = await fetchDietaryRestrictions();
        // const namesOnly = allOptions.map((opt: any) => opt.name);
        // setAllDietaryOptions(namesOnly);
        setGoogleId(userData.googleId || null);
        setPassword(userData.passwordHash || null);
        console.log("googleId: ", userData.googleId, "password: ", userData.passwordHash);

      } catch (error) {
        toast.error("שגיאה בטעינת פרופיל");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);



  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    if (!userId) {
      toast.error("User ID not found. Please try logging in again.");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("image", selectedFile);
      const uploadUrl = `http://localhost:3001/api/users/${userId}/uploadImage`;
      await axios.post(uploadUrl, formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setShowImageSavedModal(true);
    } catch (error) {
      console.error("שגיאה בהעלאת תמונה:", error);
      toast.error("שגיאה בהעלאת תמונה ❌");
    }
  };


  const handleRemoveImage = async () => {
    if (!userId) {
      toast.error("User ID not found. Please try logging in again.");
      return;
    }

    try {
      const response = await removeProfileImage(userId);

      if (response.success) {
        setImage(""); // מנקה את התמונה בפרונט
        toast.success("התמונה הוסרה בהצלחה");
      } else {
        toast.error("שגיאה בהסרת תמונה");
      }
    } catch (error) {
      console.error("שגיאה בהסרת תמונה:", error);
      toast.error("שגיאה בהסרת תמונה ❌");
    }
  };

  const validateEmail = (email: string): boolean => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validateName = (name: string): boolean => {
    return /^[\u0590-\u05FFa-zA-Z\s]+$/.test(name.trim()) && name.trim().length > 1;
  };

  if (loading) {
    return <div className="text-center mt-20">טוען פרופיל...</div>;
  }

  const handleUnlinkGoogle = async () => {
    try {
      await unlinkGoogleAccount();
      setGoogleId(null);
      toast.success("Google account unlinked successfully!");
    }
    catch (error) {
      console.error("Unlink failed", error);
      toast.error("Failed to unlink Google account");
    }
  }
  const handleDeleteAccount = async () => {
    try {
      const user = await fetchAuthenticatedUser();
      const id = user.id;
      const email = user.email;
      const result = await deleteAccount(id);
      if (result) {
        await sendAccountDeletedEmail(
          email,
          "Delete Account",
          "החשבון שלך נמחק בהצלחה"
        );
        toast.success("!Account deleted successfully");
        setTimeout(() => {
          navigate("/login");
        }, 5000);

      }
    } catch (error: any) {
      console.error('Error deleting account: ', error);
      // אם יש error.message נציג אותו, אחרת הודעה כללית
      toast.error(error.message || "Something went wrong. Please try again.");
    }

  };
  const handleSaveAll = async () => {
    if (!validateName(name)) {
      setNameError("השם חייב להכיל רק אותיות בעברית או אנגלית");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("אימייל לא תקין");
      return;
    }
    let temp = language;
    if (language == "עברית") {
      temp = "he"
    }
    if (language == "English") {
      temp = "en"
    }
    if (validateName(name) && validateEmail(email)) {
      try {
        const dietaryRestrictionsIds = dietaryRestrictions.map((restriction) => restriction.toString());
        const user = await fetchAuthenticatedUser();
        const id = user.id;
        const result = await updateUser(id, name, email, language, dietaryRestrictionsIds);
        if (result) {
          toast.success("All changes saved successfully!");
        }
      } catch (error) {
        console.error('Error updating user: ', error);
        toast.error("Something went wrong. Please try again.");
      }
    };
  };

  return (
    <motion.div
      initial={{ x: "100vw", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 60, damping: 15 }}
      className="p-6 bg-white min-h-screen text-right font-sans w-full px-4"
      dir="rtl"
    >
      {!embedded && (
        <h2 className="text-2xl text-green-700 font-bold text-center mb-8">
          Personal Profile
        </h2>
      )}
      <div className="w-full max-w-xl mx-auto">
        <div className="flex justify-center mt-4 mb-8">
          <label className="relative cursor-pointer group w-24 h-24 sm:w-32 sm:h-32">
            {image ? (
              <img
                src={image}
                alt="Profile"
                className="rounded-full object-cover w-full h-full border-4 border-green-500 shadow-md transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <UserIcon className="w-full h-full text-gray-400" />
            )}
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-full transition-opacity">
              <span className="text-white text-sm font-semibold">
                {React.createElement(FaCamera as unknown as React.FC)}
              </span>

            </div>
            <button
              onClick={handleRemoveImage}
              className="text-sm text-red-600 hover:underline absolute top-15 right-4"            >
              <TrashIcon className="inline-block mr-1" />
              מחק תמונה
            </button>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </label>

        </div>
        <EditableField
          label="Full Name"
          value={name}
          onChange={(val) => setName(val)}
          onValidate={(val) => {
            if (!validateName(val)) setNameError("השם חייב להכיל רק אותיות בעברית או אנגלית");
            else setNameError("");
          }}
          error={nameError}
        />

        <EditableField
          label="Gmail"
          value={email}
          onChange={(val) => setEmail(val)}
          onValidate={(val) => {
            if (!validateEmail(val)) setEmailError("אימייל לא תקין");
            else setEmailError("");
          }}
          error={emailError}
        />


        <DietaryRestrictionsList
          selected={dietaryRestrictions}
          onChange={setDietaryRestrictions}
        />



        <EditableField
          label="Preferred Language"
          value={language}
          onChange={setLanguage}
          isSelect
          onValidate={() => { }}
          options={[
            { value: "he", label: "עברית" },
            { value: "en", label: "English" },
          ]}
        />
        <div className="bg-gray-100 rounded-xl p-4 mb-4 shadow-sm w-full flex justify-between items-center">
          <span className="text-gray-800 font-semibold">העדפות קבלת מיילים</span>
          <Pencil
            onClick={() => setShowNotificationModal(true)} // ← פה נפתח המודאל
            className="text-green-700 hover:text-green-800 cursor-pointer"
            size={18}
          />
        </div>

        {showNotificationModal && (
          <NotificationPreferencesComponent
            userId={userId!}
            onClose={() => setShowNotificationModal(false)} // ← סגירת המודאל
          />
        )}

        {
          password && password?.trim() !== "" && (
            <button
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mx-auto"
              onClick={() => navigate("/change-password")}
            >
              <LockIcon />
              Change Password
            </button>
          )
        }


        <div>
          {
            googleId === null ? (
              <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
                <div className="bg-white p-4 rounded-xl flex justify-center ">
                  <LinkGoogleAccount onLinked={(googleId: string) => setGoogleId(googleId)} />
                </div>
              </GoogleOAuthProvider>
            ) : password && password?.trim() !== "" ? (
              <button onClick={handleUnlinkGoogle}>
                ❌ נתק חשבון גוגל
              </button>
            ) : null
          }
        </div>





        {/* שינוי סיסמה */}
        {password && password.trim() !== "" ? (
          <button
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mx-auto"
            onClick={() => setShowChangePassword(true)}
          >
            <LockIcon />
            שינוי סיסמה
          </button>
        ) : (
          // <div className="w-full flex flex-col items-center">
          //   <button
          //     className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-400 text-white px-6 py-3 rounded-xl font-semibold mx-auto cursor-not-allowed"
          //     disabled
          //     type="button"
          //     tabIndex={-1}
          //     style={{ opacity: 0.7 }}
          //   >
          //     <LockIcon />
          //     שינוי סיסמה
          //   </button>
          //   <p className="text-gray-500 text-center mt-2">
          //     נרשמת באמצעות Google ולכן אין לך אפשרות לשנות סיסמה.<br />
          //     אם תרצה להגדיר סיסמה, עבור ל-<b>שכחתי סיסמה</b> במסך ההתחברות.
          //   </p>
          // </div>
          <></>
        )}
        {showChangePassword && (
          <ChangePassword onClose={() => setShowChangePassword(false)} />
        )}
        <br />

        <div>
          {googleId === null ? (
            <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
              <div className="App">
                <LinkGoogleAccount onLinked={(googleId: string) => setGoogleId(googleId)} />
              </div>
            </GoogleOAuthProvider>
          ) : password && password?.trim() !== "" ? (
            <button onClick={handleUnlinkGoogle}>
              ❌ נתק חשבון גוגל
            </button>
          ) : null}
        </div>
        <br />
        <div className="flex justify-center items-center text-center gap-4">
          <button
            onClick={handleDeleteAccount}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition rounded-xl"
          >
            Delete Account
            <TrashIcon />
          </button>
          <button
            onClick={() => {
              Swal.fire({
                title: "Are you sure you want to log out?",
                text: "You will be logged out and redirected to the home page.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#3085d6",
                confirmButtonText: "Yes, log me out",
                cancelButtonText: "Cancel",
                background: "#fff",
                color: "#333",
                backdrop: `rgba(0,0,0,0.6)`,
              }).then((result) => {
                if (result.isConfirmed) {
                  logout();
                  toast.success("Logged out successfully");
                  setTimeout(() => navigate("/"), 1000);
                }
              });
            }}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition rounded-xl"
          >
            Logout
            <LogoutIcon />
          </button>
        </div>
        <div className="text-center mt-10">
          <button
            onClick={handleSaveAll}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mx-auto"
          >
            <Save size={20} />
          </button>
        </div>
      </div>
      <ToastContainer />
      {showImageSavedModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 max-w-sm text-center">
            <h3 className="text-xl font-bold text-green-700 mb-4">✅ התמונה נשמרה בהצלחה!</h3>
            <p className="text-gray-700 mb-6">לצפייה בתמונה המעודכנת, לחץ על כפתור הרענון.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <RefreshCwIcon />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Profile;
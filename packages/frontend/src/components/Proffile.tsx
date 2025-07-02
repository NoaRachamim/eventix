import { GoogleOAuthProvider } from "@react-oauth/google";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Save, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaCamera, FaLock, FaTrash } from "react-icons/fa";
import { FcGoogle } from 'react-icons/fc';
import { FiLogOut } from 'react-icons/fi';
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DietaryRestrictionsList from "./DietaryRestrictionsList";
import { useAuth } from '../context/AuothContext';
import axios from "axios";
import Swal from 'sweetalert2';


//  import { getMyProfile } from "../services/usersService"; 

import { fetchAuthenticatedUser, unlinkGoogleAccount } from "../services/usersService"; // תעדכני את הנתיב לפי מבנה הפרויקט שלך
import LinkGoogleAccount from "./LinkGoogleAccount";
// import { getMyProfile } from "../services/usersService"; // תעדכני את הנתיב לפי מבנה הפרויקט שלך
import { updateUser } from "../services/usersService"; // תעדכני את הנתיב לפי מבנה הפרויקט שלך
const GoogleIcon = FcGoogle as unknown as React.FC;
const LockIcon = FaLock as unknown as React.FC;
const TrashIcon = FaTrash as unknown as React.FC;
const LogoutIcon = FiLogOut as unknown as React.FC;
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
  options?: string[];
  error?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  const handleSave = () => {
    if (!error && tempValue.trim() !== "") {
      onChange(tempValue);
      setIsEditing(false);
    }
  }

  const handleCancel = () => {
    setTempValue(value);
    onValidate(value);
    setIsEditing(false);
  };

  const isSaveDisabled = !!error || tempValue.trim() === "";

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
            <span className="text-gray-700">{value || "Not entered yet"}</span>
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
                onChange={(e) => {
                  setTempValue(e.target.value);
                  onValidate(e.target.value);
                }}
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ) : isSelect ? (
              <select
                value={tempValue}
                onChange={(e) => {
                  setTempValue(e.target.value);
                  onValidate(e.target.value);
                }}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={tempValue}
                onChange={(e) => {
                  setTempValue(e.target.value);
                  onValidate(e.target.value);
                }}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            )}
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <div className="flex gap-2 justify-end">
              <button
                onClick={handleSave}
                disabled={isSaveDisabled}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition ${isSaveDisabled
                  ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700"
                  }`}
              >
                <Save size={16} />
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Profile({ embedded = false, onImageChange }: { embedded?: boolean; onImageChange?: (img: string) => void; }) {
  const navigate = useNavigate();
  const [name, setName] = useState("אביטל בן שמחון");
  const [email, setEmail] = useState("avital@example.com");
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  let [language, setLanguage] = useState("עברית");
  const [nameError, setNameError] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const [image, setImage] = useState<string>("https://pin.it/3fBYJsM5B");
  const { logout, isAuthenticated } = useAuth();

  // useEffect(() => {
  //   const storedImage = localStorage.getItem("profileImage");
  //   if (storedImage) {
  //     setImage(storedImage);
  //   }
  // }, []);

  // useEffect(() => {
  //   async function fetchProfile() {
  //     try {
  //       // const profile = await getMyProfile();
  //       setName(profile.fullName);
  //       setEmail(profile.email);
  //       setLanguage(profile.language);
  //       setDietaryRestrictions(profile.dietaryRestrictions || []);
  //     } catch (error) {
  //       toast.error("Failed to load profile");
  //       console.error(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   fetchProfile();
  // }, []);

  const [googleId, setGoogleId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const userData = await fetchAuthenticatedUser();
      
        setName(userData.name || "");
        setEmail(userData.email || "");
        setImage(userData.imageUrl || "");
        // setDietaryRestrictions(userData.dietaryRestrictions || []);
        console.log("userData.imageUrl:", userData.imageUrl);
        console.log("image:", image);

        // המשך נתונים...
        setGoogleId(userData.googleId || null);
        setUserId(userData.id || null);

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

    try {
      const formData = new FormData();
      formData.append("profileImage", selectedFile);

      await axios.post('/api/users/upload-image', formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const updatedUser = await fetchAuthenticatedUser();
      if (updatedUser.imageUrl) {
        setImage(updatedUser.imageUrl || ""); 
        onImageChange?.(updatedUser.imageUrl);
        toast.success("התמונה עודכנה בהצלחה ✅");
      } else {
        toast.error("⚠️ התמונה לא נשמרה בשרת");
      }
    } catch (error: any) {
      console.error("שגיאה בהעלאת תמונה:", error);
      toast.error("שגיאה בהעלאת תמונה ❌");
    }
  };


  const handleSaveAll = async () => {
    console.log("Saving all changes...");
    
    if (!validateName(name)) {
        setNameError("השם חייב להכיל רק אותיות בעברית או אנגלית");
    }
    if (!validateEmail(email)) {
        setEmailError("אימייל לא תקין");
    }
    let temp= language;
    if(language=="עברית"){
       temp="he" 
    }
    if(language=="English"){
      temp="en"
    }
    console.log("Saving user data:",name,email);
    
    if (validateName(name) && validateEmail(email)) {
      toast.success("All changes saved successfully!");
    }
   if(language=="עברית" ) {
      
    }
    if(language=="English" ) {
      
    }
  
        try {
          console.log("try to update user");
          
            // המרה למערך מתאים עבור dietaryRestrictions
            const dietaryRestrictionsIds = dietaryRestrictions.map((restriction) => restriction.toString());

            const user = await fetchAuthenticatedUser();
            const id = user.id; // Assuming user has an id field

            const result = await updateUser(id, name, email, temp, dietaryRestrictionsIds);
            console.log("User updated successfully:", result);
            if (result) {
                toast.success("All changes saved successfully!");
            }
        } catch (error) {
            console.error('Error updating user: ', error);
            toast.error("Something went wrong. Please try again.");
        }
    }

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
            <img
              src={image}
              alt="Profile"
              className="rounded-full object-cover w-full h-full border-4 border-green-500 shadow-md transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-full transition-opacity">
              <span className="text-white text-sm font-semibold">
                {React.createElement(FaCamera as unknown as React.FC)}
              </span>
            </div>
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
          options={["עברית", "English"]}
        />

        <button
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mx-auto"
          onClick={() => navigate("/change-password")}
        >
          <LockIcon />
          Change Password
        </button>

        <br />

        <div>
          {googleId === null ? (
            <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
              <div className="App">
                <LinkGoogleAccount onLinked={(googleId: string) => setGoogleId(googleId)} />
              </div>
            </GoogleOAuthProvider>
          ) : (
            <button onClick={handleUnlinkGoogle}>
              ❌ נתק חשבון גוגל
            </button>
          )}
        </div>

        <br />
        <div className="flex justify-center items-center text-center gap-4">
          <button
            onClick={() => navigate("/remove-account")}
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
    </motion.div>
  );
}
export default Profile;

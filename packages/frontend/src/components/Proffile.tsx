import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Pencil, Save, X } from "lucide-react";

function EditableField({
  label,
  value,
  onChange,
  isTextarea = false,
  isSelect = false,
  options = [],
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  isTextarea?: boolean;
  isSelect?: boolean;
  options?: string[];
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  const handleSave = () => {
    onChange(tempValue);
    setIsEditing(false);
    toast.success(`${label} updated successfully!`);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  useEffect(() => {
    setTempValue(value);
  }, [value]);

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
            <span className="text-gray-700">{value || "Not was entered yet"}</span>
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
                onChange={(e) => setTempValue(e.target.value)}
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ) : isSelect ? (
              <select
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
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
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            )}

            <div className="flex gap-2 justify-end">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
              >
                <Save size={16} /> Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition"
              >
                <X size={16} /> Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Profile({
  embedded = false,
  onImageChange,
}: {
  embedded?: boolean;
  onImageChange?: (img: string) => void;
}) {
  const [name, setName] = useState("אביטל בן שמחון");
  const [email, setEmail] = useState("avital@example.com");
  const [dietaryRestrictions, setDietaryRestrictions] = useState(
    "צמחונית, ללא גלוטן"
  );
  const [notes, setNotes] = useState("רגישה למוצרי חלב");
  const [language, setLanguage] = useState("עברית");

  const [image, setImage] = useState<string>(
    "https://i.pravatar.cc/150?img=32"
  );

  // טען תמונה מ-localStorage בפעם הראשונה
  useEffect(() => {
    const storedImage = localStorage.getItem("profileImage");
    if (storedImage) {
      setImage(storedImage);
    }
  }, []);

  // טיפול בהעלאת תמונה ושמירה ב-localStorage
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          const img = reader.result.toString();
          setImage(img);
          localStorage.setItem("profileImage", img);
          onImageChange?.(img);
          toast.success("Image updated successfully!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAll = () => {
    toast.success("All changes saved successfully!");
  };

  return (
    <motion.div
      initial={{ x: "100vw", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 60, damping: 15 }}
      className="p-6 bg-white min-h-screen text-right font-sans"
      dir="rtl"
    >
      {!embedded && (
        <h2 className="text-2xl text-green-700 font-bold text-center mb-8">
         Personal Profile
        </h2>
      )}

      <div className="max-w-2xl mx-auto">
        {/* תמונת פרופיל עם עיצוב מודרני */}
        <div className="flex justify-center mt-4 mb-8">
          <label className="relative cursor-pointer group w-32 h-32">
            <img
              src={image}
              alt="Profile"
              className="rounded-full object-cover w-full h-full border-4 border-green-500 shadow-md transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-full transition-opacity">
              <span className="text-white text-sm font-semibold">
               Change Image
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

        <EditableField label="Full Name" value={name} onChange={setName} />
        <EditableField label="Gmaill" value={email} onChange={setEmail} />
        <EditableField
          label="List of dietary restrictions"
          value={dietaryRestrictions}
          onChange={setDietaryRestrictions}
          isTextarea
        />
        <EditableField
          label="Preferred Language"
          value={language}
          onChange={setLanguage}
          isSelect
          options={["עברית", "English"]}
        />
        <EditableField
          label="Custom Notes"
          value={notes}
          onChange={setNotes}
          isTextarea
        />

        <div className="text-center mt-10">
          <button
            onClick={handleSaveAll}
            className="flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition mx-auto"
          >
            <Save size={20} /> Save All Changes
          </button>
        </div>
      </div>

      <ToastContainer />
    </motion.div>
  );
}

export default Profile;

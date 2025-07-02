// components/ProfileImageUploader.tsx
import React, { useState, useRef, useEffect } from "react";

interface ProfileImageUploaderProps {
  imageBase64: string | null;
  onImageChange: (base64: string | null) => void;
  defaultImage?: string;
}

const defaultProfileImage = "/default-profile.png"; // נתיב לתמונת ברירת מחדל שלך

export function ProfileImageUploader({ imageBase64, onImageChange, defaultImage }: ProfileImageUploaderProps) {
  const inputFileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onImageClick = () => {
    inputFileRef.current?.click();
  };

  // אם המשתמש מוחק את התמונה (אפשרי להוסיף כפתור מחיקה), אפשר להגדיר כאן (רשות)
  // למשל onImageChange(null);

  return (
    <div className="flex flex-col items-center">
      <div
        className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-300 cursor-pointer relative"
        onClick={onImageClick}
        title="לחץ להעלות תמונת פרופיל"
      >
        <img
          src={imageBase64 || defaultImage || defaultProfileImage}
          alt="Profile"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2 m-2 text-white shadow-lg">
          ✏️
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={inputFileRef}
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

import React, { useRef, useState } from "react";

interface ProfileImageUploaderProps {
  imageBase64: string | null;
  onImageChange: (base64: string | null) => void;
}

const defaultProfileImage =
  "https://cdn-icons-png.flaticon.com/512/149/149071.png";

export function ProfileImageUploader({
  imageBase64,
  onImageChange,
}: ProfileImageUploaderProps) {
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      onImageChange(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const onDeleteImage = () => {
    onImageChange(null);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {/* תמונה עם Drag & Drop ואייקון פלוס */}
      <div
        onClick={() => inputFileRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative w-24 h-24 rounded-full border-2 ${isDragging ? "border-blue-500 bg-blue-100" : "border-gray-300"
          } cursor-pointer flex items-center justify-center overflow-hidden`}
        title="לחץ כדי להעלות תמונה"
      >
        <img
          src={imageBase64 || defaultProfileImage}
          alt="תמונת פרופיל"
          className="w-full h-full object-cover"
        />

        {/* אייקון פלוס מעל התמונה (באמצע, חצי שקוף) */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <div className="bg-white text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold shadow">
            +
          </div>
        </div>
      </div>


      {/* כפתור מחיקה (רק אם יש תמונה) */}
      {imageBase64 && (
        <button
          className="text-sm text-red-600 hover:underline"
          onClick={onDeleteImage}
        >
          🗑️ מחק תמונה
        </button>
      )}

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

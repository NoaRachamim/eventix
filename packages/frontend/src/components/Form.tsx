import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import eventService from '../services/eventsService';

type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';

export interface Event {
  id: string;
  title: string;
  description?: string;
  location: string;
  datetime: Date;
  language: 'en' | 'he';
  mealType: MealType;
  expectedCount: number;
  actualCount: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  islimited: boolean;
  image?: string;
}

const getNowForInput = () => {
  const now = new Date();
  now.setSeconds(0, 0);
  return now.toISOString().slice(0, 16);
};

const FormTailwind: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t }: { t: (key: string) => string } = useTranslation();
  const [formData, setFormData] = useState<Event>({
    title: '',
    description: '',
    location: '',
    datetime: getNowForInput(),
    language: 'en',
    expectedCount: 0,
    mealType: 'meat',
    islimited: false,
    image: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await eventService.createEvent(formData);
    onClose(); // סגור את המודל לאחר ההגשה
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const reader = new FileReader();

    reader.onload = function (event) {
      setFormData((prev) => ({
        ...prev,
        image: event.target?.result as string
      }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white rounded-lg shadow-md p-6 mt-4 transition-shadow hover:shadow-xl">
    <div className="bg-black">
  <h3 className="text-xl font-bold text-center text-white p-4">create event</h3>
</div>

        <div className="mb-4 ">
          <label htmlFor="title" className="block font-medium mb-1">{t('Create.title')}</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full h-[20px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.title')}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="location" className="block font-medium mb-1">{t('Create.location')}</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full h-[20px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.location')}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="block font-medium mb-1">{t('Create.description')}</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full h-[30px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y text-sm"
            placeholder={t('Create.description')}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="datetime" className="block font-medium mb-1">{t('Create.datetime')}</label>
          <input
            type="datetime-local"
            id="datetime"
            name="datetime"
            value={formData.datetime}
            onChange={handleChange}
            required
            className="w-full h-[20px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="expectedCount" className="block font-medium mb-1">{t('Create.expectedCount')}</label>
          <input
            type="number"
            id="expectedCount"
            name="expectedCount"
            value={formData.expectedCount}
            onChange={handleChange}
            required
            className="w-full h-[20px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.expectedCount')}
          />
        </div>

       <div className="mb-4">
  <label htmlFor="image" className="block font-medium mb-1">{t('Create.image')}</label>
  <div className="relative">
    <input
      type="file"
      id="image"
      name="image"
      accept="image/*"
      onChange={handleImageChange}
      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
    />
    {formData.image && (
      <div className="flex justify-center items-center w-full h-32 rounded-full cursor-pointer hover:border-blue-500 transition duration-300">
        <img src={formData.image} alt="תצוגה מקדימה" className="w-20 h-20 object-cover rounded-full" />
      </div>
    )}
   
  </div>
</div>
        <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2 rounded-lg shadow-lg transition-transform transform hover:scale-105">
          {t('Create.submit')}
        </button>
      </form>
    </div>
  );
};

export default FormTailwind;



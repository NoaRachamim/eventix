
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useTranslation } from 'react-i18next'; // ייבוא של useTranslation



type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';

interface FormData {
  title: string;
  description?: string;
  location: string;
  datetime: string;
  language: 'en' | 'he';
  expectedCount: number;
  mealType: MealType;
   hasRestriction: boolean ;
}

const getNowForInput = () => {
  const now = new Date();
  now.setSeconds(0, 0);
  return now.toISOString().slice(0, 16);
};
interface FormTailwindProps {
  onClose: () => void; 
}
const FormTailwind: React.FC<FormTailwindProps> = ({ onClose }) =>{
const { t }: { t: (key: string) => string } = useTranslation();
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    location: '',
    datetime: getNowForInput(),
    language: 'en',
    expectedCount: 0,
    mealType: 'meat',
    hasRestriction: false
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => { 
  e.preventDefault();
  try {
    const response = await fetch('/api/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
console.log("formData", formData);

    const data = await response.json();
 console.log('Event created successfully:', data);
  onClose(); 
    return data;
    
  } catch (error) {
    console.error('Error creating event:', error);
  }
 
};


  return (
   
      <form
        onSubmit={handleSubmit}
        className=" pt-0 pb-0 pl-0 pr-0 w-full max-w-md bg-white rounded-lg shadow-md p-4 mt-4 transition-shadow hover:shadow-xl max-h-[95vh] overflow-y-auto"
      >
        <h3 className="mb-4 text-xl font-bold text-center text-gray-800">new event</h3>

        <div className="mb-2">
          <label htmlFor="title" className="block font-medium mb-1">{t('Create.title')}</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.title')}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="description" className="block font-medium mb-1">{t('Create.description')}</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full min-h-[40px] p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y text-sm"
            placeholder={t('Create.description')}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="location" className="block font-medium mb-1">{t('Create.location')}</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.location')}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="datetime" className="block font-medium mb-1">{t('Create.datetime')}</label>
          <input
            type="datetime-local"
            id="datetime"
            name="datetime"
            value={formData.datetime}
            onChange={handleChange}
            required
            className="w-full p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

        <div className="mb-3 flex items-center gap-2">
          <label className="font-medium text-sm">{t('Create.language')}</label>
          <button
            type="button"
            aria-pressed={formData.language === 'he'}
            onClick={() =>
              setFormData({
                ...formData,
                language: formData.language === 'en' ? 'he' : 'en',
              })
            }
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
              formData.language === 'he' ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                formData.language === 'he' ? 'translate-x-4' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="font-bold text-sm">
            {formData.language === 'he' ? 'עברית' : 'English'}
          </span>
        </div>

        <div className="mb-2">
          <label htmlFor="expectedCount" className="block font-medium mb-1">{t('Create.expectedCount')}</label>
          <input
            type="number"
            id="expectedCount"
            name="expectedCount"
            value={formData.expectedCount}
            onChange={handleChange}
            required
            className="w-full p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder={t('Create.expectedCount')}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="mealType" className="block font-medium mb-1">{t('Create.mealType')}</label>
          <select
            id="mealType"
            name="mealType"
            value={formData.mealType}
            onChange={handleChange}
            className="w-full p-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          >
            <option value="meat">{t('Create.mealTypeOptions.meat')}</option>
            <option value="dairy">{t('Create.mealTypeOptions.dairy')}</option>
            <option value="vegetarian">{t('Create.mealTypeOptions.vegetarian')}</option>
            <option value="vegan">{t('Create.mealTypeOptions.vegan')}</option>
            <option value="kosher">{t('Create.mealTypeOptions.kosher')}</option>
            <option value="bbq">{t('Create.mealTypeOptions.bbq')}</option>
            <option value="other">{t('Create.mealTypeOptions.other')}</option>
          </select>
        </div>
        <div className="mb-2">
  <label className="flex items-center">
    <input
      type="checkbox"
      name="hasRestriction"
      checked={formData.hasRestriction}
      onChange={(e) => setFormData({ ...formData, hasRestriction: e.target.checked })}
      className="mr-2"
    />
    {t('Create.hasRestriction')}
  </label>
</div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-2 rounded transition-colors text-sm mt-3"
        >
          {t('Create.submit')}
        </button>
      </form>
    
  );
};

export default FormTailwind;
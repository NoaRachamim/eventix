import React, { useEffect, useState } from 'react';
import {AccountLocation,LocationType} from '@eventix/shared';


interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (location: AccountLocation) => void;
  initialData?: AccountLocation | null; // אם יש ערך – זה עריכה
}



const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose, onSubmit, initialData = null }) => {

  const initialLocation: AccountLocation = {
    id:'',
    name: '',
    address: '',
    locationType: 'other',
  };

  const [location, setLocation] = useState<AccountLocation>(initialLocation);

  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLocation(initialData || initialLocation);
      setTimeout(() => setShow(true), 10);
    } else {
      setShow(false);
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(location);
    onClose();
  };

  if (!isOpen) return null;
  const isEdit = Boolean(initialData);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm transition-opacity duration-300">
      <div
        className={`bg-white w-full max-w-md p-6 rounded-xl shadow-lg relative transform transition-all duration-300
        ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <button onClick={onClose} className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl">×</button>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {isEdit ? 'עריכת מיקום' : 'הוספת מיקום חדש'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-700">שם</label>
            <input
              type="text"
              value={location.name}
              onChange={(e) => setLocation({ ...location, name: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">כתובת</label>
            <input
              type="text"
              value={location.address}
              onChange={(e) => setLocation({ ...location, address: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">סוג מיקום</label>
            <select
              value={location.locationType}
              onChange={(e) => setLocation({ ...location, locationType: e.target.value as LocationType })}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              required
            >
              <option value="">בחר סוג</option>
              <option value="home">🏠 בית</option>
              <option value="parents">👨‍👩‍👧‍👦 הורים</option>
              <option value="inlaws">👰 חמות</option>
              <option value="friends">👥 חברים</option>
              <option value="other">📍 אחר</option>
            </select>
          </div>

          <div className="pt-3 text-right">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">
              {isEdit ? 'עדכון' : 'שמירה'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LocationModal;

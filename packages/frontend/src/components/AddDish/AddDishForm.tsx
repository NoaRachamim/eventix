
import React, { useState } from 'react';
import './AddDishForm.css';
import { addMenuAction } from '../../services/menuActionService';
import { AssignedMenuItem, MenuAction, MenuActionData, User } from '@eventix/shared';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react'
import { fetchAuthenticatedUser } from '../../services/usersService';


interface Category {
  id: string;
  name: string;
}

interface AddDishFormProps {
  onClose: () => void;
  onDishAdded: (dish: any) => void;
  categories: AssignedMenuItem[];
}

const AddDishForm: React.FC<AddDishFormProps> = ({ onClose, onDishAdded, categories }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [error, setError] = useState('');
  const { eventId } = useParams<{ eventId: string }>();
  const [userid, setUserId] = useState<string>();
  const toggleTags = (value: string) => {
        setTags(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
    };
    const [Tags, setTags] = useState<string[]>([]);
  useEffect(() => {
    const getUser = async () => {
      const user: User = await fetchAuthenticatedUser();
      setUserId(user.id);
    }
    getUser();
  }, [])
  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    if (!name || !selectedCategoryId) {
      setError('שם המנה והקטגוריה הם שדות חובה');
      return;
    }
    if (!eventId) {
      setError(' eventId הם שדות חובה');
      return;
    }
    if (!userid) {
      setError(' userid הם שדות חובה');
      return;
    }
    // כאן יוצרים את האובייקט
    const actionData: MenuActionData = {
      name,
      notes: description,
      categoryId: selectedCategoryId,
      isCategory: false,
      tags:Tags,
      position: 2
    };
    const menuAction: MenuAction = {
      id: "",
      eventId: eventId,
      userId: userid,
      actionType: 'add_dish',
      actionData: actionData,
      timestamp: new Date(),

    }
    try {
      const response = await addMenuAction(menuAction)
      onDishAdded(name);
      onClose();
    } catch (err) {
      setError('שגיאה בשליחה לשרת');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>הוספת מנה חדשה</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="שם המנה"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="תיאור"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select
            value={selectedCategoryId}
            onChange={(e) => setSelectedCategoryId(e.target.value)}
            required
          >
            <option value="">בחר קטגוריה</option>
            {categories
              .filter((cat) => cat.item && cat.item.isCategory === true)
              .map((cat) => (
                <option key={cat.item.id} value={cat.item.id}>
                  {cat.item.name}
                </option>
              ))}
          </select>
         <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "10px" }}>תגיות:</label>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
          }}>
            {["Gluten", "peanuts", "soya", "milk", "eggs", "kosher", "vegan"].map(tag => (
              <label key={tag} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                minWidth: '120px',
                border: '1px solid #ccc',
                padding: '5px 10px',
                borderRadius: '6px',
                backgroundColor: '#F9F9F9'
              }}>
                <input
                  type="checkbox"
                  checked={Tags.includes(tag)}
                  onChange={() => toggleTags(tag)}
                />
                {tag}
              </label>
            ))}
          </div>
        </div>
          <button type="submit">אישור</button>
        </form>
        <button onClick={onClose} style={{ marginTop: '10px' }}>ביטול</button>
      </div>
    </div>
  );
};

export default AddDishForm;

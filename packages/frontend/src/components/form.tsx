import './form.css';
import React, { useState } from 'react';

interface FormData {
    id: string;
    title: string;
    description?: string;
    location: string;
    datetime: Date;
    language: 'en' | 'he';
    expectedCount: number;
    actualCount: number;
    createdBy: string;
    mealType: MealType;
}

type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';

const StyledForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        id: '',
        title: '',
        description: '',
        location: '',
        datetime: new Date(),
        language: 'en',
        expectedCount: 0,
        actualCount: 0,
        createdBy: '',
        mealType: 'meat'
    });

   const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;
  if (name === 'expectedCount' || name === 'actualCount') {
    setFormData({ ...formData, [name]: Number(value) });
  } else if (name === 'datetime') {
    setFormData({ ...formData, datetime: new Date(value) });
  } else {
    setFormData({ ...formData, [name]: value });
  }
};
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Submitted Data:', formData);
    };

    return (
        <div className='App1'>
        <form
            onSubmit={handleSubmit}
            style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '16px',
                margin: '8px',
                backgroundColor: '#f9f9f9',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            }}
        >
            <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>new event</h3>
            
            <div style={{ marginBottom: '12px' }}>
    <label htmlFor="title">Title:</label>
    <input
        type="text"
        id="title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
        style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
    />
</div>
           <div style={{ marginBottom: '12px' }}>
    <label htmlFor="description">Description:</label>
    <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        style={{
            width: '100%',
            minHeight: '60px',
            padding: '8px',
            marginTop: '4px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            resize: 'vertical' // allows the user to resize vertically
        }}
    />
</div>
            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="location">Location:</label>
                <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>
            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="datetime">Date & Time:</label>
                <input
                    type="datetime-local"
                    id="datetime"
                    name="datetime"
                    value={formData.datetime instanceof Date ? formData.datetime.toISOString().slice(0, 16) : ''}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>
           
<div style={{ marginBottom: '12px' }}>
    <label htmlFor="language">Language:</label>
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <button
            type="button"
            onClick={() => setFormData({ ...formData, language: 'en' })}
            style={{
                backgroundColor: formData.language === 'en' ? '#007BFF' : '#f0f0f0',
                color: formData.language === 'en' ? '#fff' : '#333',
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '8px 16px',
                cursor: 'pointer'
            }}
        >
            English
        </button>
        <button
            type="button"
            onClick={() => setFormData({ ...formData, language: 'he' })}
            style={{
                backgroundColor: formData.language === 'he' ? '#007BFF' : '#f0f0f0',
                color: formData.language === 'he' ? '#fff' : '#333',
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '8px 16px',
                cursor: 'pointer'
            }}
        >
            Hebrew
        </button>
    </div>
</div>

            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="expectedCount">Expected Count:</label>
                <input
                    type="number"
                    id="expectedCount"
                    name="expectedCount"
                    value={formData.expectedCount}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>
            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="mealType">Meal Type:</label>
                <select
                    id="mealType"
                    name="mealType"
                    value={formData.mealType}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                    <option value="meat">Meat</option>
                    <option value="dairy">Dairy</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="kosher">Kosher</option>
                    <option value="bbq">BBQ</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="actualCount">Actual Count:</label>
                <input
                    type="number"
                    id="actualCount"
                    name="actualCount"
                    value={formData.actualCount}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>
            
            
            <button
                type="submit"
                style={{
                    backgroundColor: '#007BFF',
                    color: '#fff',
                    padding: '10px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Submit
            </button>
        </form>
        </div>
    );
};

export default StyledForm;
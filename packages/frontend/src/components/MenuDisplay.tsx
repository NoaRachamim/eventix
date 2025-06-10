import React from 'react';
import { User, MenuItem } from '../../../shared/src/types'  

const MenuDisplay: React.FC = () => {
  
  const users: User[] = [
    { id: 'u1', name: 'דני כהן', email: 'dani@example.com', language: 'he', dietaryRestrictions: [], createdAt: new Date(), updatedAt: new Date() },
    { id: 'u2', name: 'שרה לוי', email: 'sarah@example.com', language: 'he', dietaryRestrictions: [], createdAt: new Date(), updatedAt: new Date() },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 'c1',
      name: 'מנות ראשונות',
      tags: [],
      isCategory: true,
      position: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'd1',
      name: 'חומוס',
      notes: 'בלי טחינה',
      tags: ['vegan', 'gluten-free'],
      assignedTo: 'u1',
      categoryId: 'c1',
      position: 1,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'd2',
      name: 'סלט ירקות',
      tags: ['vegan', 'kosher'],
      assignedTo: 'u2',
      categoryId: 'c1',
      position: 2,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'c2',
      name: 'מנות עיקריות',
      tags: [],
      isCategory: true,
      position: 2,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'd3',
      name: 'סטייק',
      notes: 'ללא תוספות',
      tags: ['meat', 'kosher'],
      assignedTo: 'u1',
      categoryId: 'c2',
      position: 1,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const getUserName = (userId?: string) => {
    if (!userId) return 'לא משויך';
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'משתמש לא נמצא';
  };

  const categories = menuItems.filter(item => item.isCategory);
  const dishes = menuItems.filter(item => !item.isCategory);

  return (
    <div>
      {categories.map(category => (
        <div key={category.id} style={{ marginBottom: '20px' }}>
          <h2>{category.name}</h2>
          <ul>
            {dishes
              .filter(dish => dish.categoryId === category.id)
              .sort((a, b) => a.position - b.position)
              .map(dish => (
                <li key={dish.id} style={{ marginBottom: '10px' }}>
                  <strong>{dish.name}</strong>{' '}
                  <span style={{ fontStyle: 'italic', color: 'gray' }}>
                    [{dish.tags.join(', ')}]
                  </span>
                  <br />
                  משויך ל: {getUserName(dish.assignedTo)}
                  {dish.notes && <p>הערות: {dish.notes}</p>}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MenuDisplay;

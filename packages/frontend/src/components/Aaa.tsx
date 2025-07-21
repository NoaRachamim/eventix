import React, { useEffect, useState } from 'react';
import { AssignedMenuItem, MenuItem, MenuAction, User } from '../../../shared/src';
import { fetchAssignedMenuItems, sendMenuAction } from '../services/menuActionService';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Aaa: React.FC = () => {
  const { t } = useTranslation();
  const { eventId } = useParams();

  const [user, setUser] = useState<User | null>(null);
  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[]>([]);
  const [draggedItem, setDraggedItem] = useState<MenuItem | null>(null);
  const [dragType, setDragType] = useState<'category' | 'dish' | null>(null);
  const [sourceCategoryId, setSourceCategoryId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loggedInUserId = user?.id || '';

  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
      } catch (err) {
        console.error('שגיאה בשליפת משתמש:', err);
      }
    };
    getUser();
  }, []);

  const loadMenu = async () => {
    setLoading(true);
    try {
      const result = await fetchAssignedMenuItems(eventId);
      setAssignedMenuItems(result.assignedMenuItems);
    } catch (err) {
      setError('שגיאה בטעינת התפריט');
      console.error('שגיאה בטעינה:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (eventId) {
      loadMenu();
    }
  }, [eventId]);

  const buildMenuAction = (item: MenuItem, oldPosition: number, newPosition: number): MenuAction => ({
    id: '',
    eventId: eventId || '',
    userId: loggedInUserId,
    actionType: 'move_item',
    timestamp: new Date(),
    actionData: {
      itemId: item.id,
      name: item.name,
      notes: item.notes,
      tags: item.tags,
      position: oldPosition,
      newPosition: newPosition,
      isCategory: item.isCategory,
      categoryId: item.categoryId,
    },
  });

  const onDragStart = (item: MenuItem) => {
    setDraggedItem(item);
    setDragType(item.isCategory ? 'category' : 'dish');
    setSourceCategoryId(item.categoryId || null);
  };

  const resetDrag = () => {
    setDraggedItem(null);
    setDragType(null);
    setSourceCategoryId(null);
  };

  const onDropCategory = (targetIndex: number) => {
    if (!draggedItem || dragType !== 'category') return;

    const categories = assignedMenuItems
      .filter(i => i.item.isCategory)
      .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

    const draggedIndex = categories.findIndex(i => i.item.id === draggedItem.id);
    if (draggedIndex === -1) return;

    const [moved] = categories.splice(draggedIndex, 1);
    categories.splice(targetIndex, 0, moved);

    const updated = assignedMenuItems.map(i => {
      if (!i.item.isCategory) return i;
      const newPos = categories.findIndex(c => c.item.id === i.item.id) + 1;
      return { ...i, item: { ...i.item, position: newPos } };
    });

    const oldPos = draggedItem.position ?? 0;
    const newPos = targetIndex + 1;

    setAssignedMenuItems(updated);
    sendMenuAction(buildMenuAction(draggedItem, oldPos, newPos));
    resetDrag();
  };

  const onDropDish = (targetIndex: number, targetCategoryId: string) => {
    if (!draggedItem || dragType !== 'dish') return;

    const dishes = assignedMenuItems
      .filter(i => !i.item.isCategory && i.item.categoryId === sourceCategoryId)
      .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

    const draggedIndex = dishes.findIndex(i => i.item.id === draggedItem.id);
    if (draggedIndex === -1) return;

    // move to different category (if allowed)
    if (sourceCategoryId !== targetCategoryId) {
      draggedItem.categoryId = targetCategoryId;
    }

    const targetDishes = assignedMenuItems
      .filter(i => !i.item.isCategory && i.item.categoryId === targetCategoryId)
      .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

    const [moved] = dishes.splice(draggedIndex, 1);
    targetDishes.splice(targetIndex, 0, moved);

    const updated = assignedMenuItems.map(i => {
      if (i.item.isCategory) return i;
      if (i.item.id === draggedItem.id) {
        return { ...i, item: { ...i.item, categoryId: targetCategoryId } };
      }
      const inTarget = targetDishes.find(d => d.item.id === i.item.id);
      if (inTarget) {
        const newPos = targetDishes.findIndex(d => d.item.id === i.item.id) + 1;
        return { ...i, item: { ...i.item, position: newPos } };
      }
      return i;
    });

    const oldPos = draggedItem.position ?? 0;
    const newPos = targetIndex + 1;

    setAssignedMenuItems(updated);
    sendMenuAction(buildMenuAction(draggedItem, oldPos, newPos));
    resetDrag();
  };

  return (
    <div className="p-4">
      {loading && <div>טוען...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="flex gap-4">
        {assignedMenuItems
          .filter(i => i.item.isCategory)
          .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0))
          .map((cat, catIndex) => (
            <div
              key={cat.item.id}
              draggable
              onDragStart={() => onDragStart(cat.item)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDropCategory(catIndex)}
              className="border p-3 rounded-md bg-white w-64"
            >
              <div className="font-bold border-b mb-2">
                {cat.item.name} ({cat.item.position})
              </div>

              <div>
                {assignedMenuItems
                  .filter(i => !i.item.isCategory && i.item.categoryId === cat.item.id)
                  .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0))
                  .map((dish, dishIndex) => (
                    <div
                      key={dish.item.id}
                      draggable
                      onDragStart={() => onDragStart(dish.item)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => onDropDish(dishIndex, cat.item.id)}
                      className="p-2 border mb-1 bg-gray-50 rounded"
                    >
                      {dish.item.name} ({dish.item.position})
                    </div>
                  ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Aaa;

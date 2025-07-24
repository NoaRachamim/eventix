import React, { useEffect, useState } from 'react';
import {
  DragDropContext,
  Draggable,
  Droppable,
  DropResult,
} from '@hello-pangea/dnd';
import { AssignedMenuItem, MenuItem, MenuAction, User } from '../../../shared/src';
import { fetchAssignedMenuItems, sendMenuAction } from '../services/menuActionService';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import UndoButton from './UndoButton';
const Aaa: React.FC = () => {
  const { t } = useTranslation();
  const { eventId } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loggedInUserId = user?.id || '';
  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
        console.log('משתמש מחובר:', currentUser);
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
      // console.log('מנות נטענו:', result.assignedMenuItems);
    } catch (err) {
      setError('שגיאה בטעינת התפריט');
      console.error('שגיאה בטעינה:', err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadMenu();
  }, [eventId, t, loadMenu]);


  // יוצרת אובייקט פעולה להזזת פריט (מנה/קטגוריה)
  const buildMenuAction = (
    item: MenuItem,
    oldPosition: number,
    newPosition: number
  ): MenuAction => ({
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
  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId, type } = result;
    if (!destination || !assignedMenuItems || !user) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    const updated = [...assignedMenuItems];
    if (type === 'dish') {
      if (destination.droppableId !== source.droppableId) {
        console.log(':no_entry: לא ניתן לגרור מנה בין קטגוריות שונות');
        return;
      }
      const categoryId = source.droppableId;
      const dishesInCategory = updated
        .filter(i => !i.item.isCategory && i.item.categoryId === categoryId)
        .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));
      const draggedIndex = source.index;
      const targetIndex = destination.index;
      if (draggedIndex === -1 || targetIndex === -1) return;
      const originalPositions = dishesInCategory.map(d => d.item.position);
      const [movedItem] = dishesInCategory.splice(draggedIndex, 1);
      dishesInCategory.splice(targetIndex, 0, movedItem);
      dishesInCategory.forEach((dish, index) => {
        dish.item.position = originalPositions[index];
      });
      const newAssigned = updated.map(i => {
        const found = dishesInCategory.find(d => d.item.id === i.item.id);
        return found ? { ...i, item: { ...i.item, position: found.item.position } } : i;
      });
      setAssignedMenuItems(newAssigned);
      const oldPosition = originalPositions[draggedIndex];
      const newPosition = originalPositions[targetIndex];
      const action = buildMenuAction(movedItem.item, oldPosition, newPosition);
      try {
        await sendMenuAction(action);
        console.log(':outbox_tray: פעולה נשלחה לשרת:', action);
      } catch (err) {
        console.error(':x: שגיאה בשליחה:', err);
      }
    }
    if (type === 'category') {
      const categories = updated
        .filter(i => i.item.isCategory)
        .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));
      const draggedIndex = categories.findIndex(i => i.item.id === draggableId);
      if (draggedIndex === -1) return;
      const [movedCategory] = categories.splice(draggedIndex, 1);
      categories.splice(destination.index, 0, movedCategory);
      const oldPosition = movedCategory.item.position ?? 0;
      // :brain: שלב חדש: רשימת מיקומים מקוריים לפי סדר קודם
      const originalPositions = categories.map(cat => cat.item.position ?? 0).sort((a, b) => a - b);
      // :brain: הצמדה של כל קטגוריה לסדר החדש – אך עם מיקום מהישן
      const categoriesWithNewPositions = categories.map((cat, index) => ({
        ...cat,
        item: {
          ...cat.item,
          position: originalPositions[index]  // בלי קפיצות
        }
      }));
      const newPosition = categoriesWithNewPositions.find(c => c.item.id === movedCategory.item.id)?.item.position ?? oldPosition;
      // עדכון סטייט
      const newAssigned = updated.map(i => {
        if (!i.item.isCategory) return i;
        const updatedCat = categoriesWithNewPositions.find(c => c.item.id === i.item.id);
        return updatedCat ?? i;
      });
      setAssignedMenuItems(newAssigned);
      // שליחת פעולה רק עבור הקטגוריה שזזה
      const action = buildMenuAction(movedCategory.item, oldPosition, newPosition);
      try {
        await sendMenuAction(action);
        console.log(':outbox_tray: פעולה נשלחה לשרת:', action);
      } catch (err) {
        console.error(':x: שגיאה בשליחה:', err);
      }
    }
  };
  return (
    <div className="p-4">
      {loading ? <div>טוען...</div> : null}
      {error ? <div className="text-red-600">{error}</div> : null}
      {(assignedMenuItems && assignedMenuItems.length > 0) &&
        <UndoButton></UndoButton>}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="categories" direction="horizontal" type="category">

          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="flex gap-4">
              {assignedMenuItems
                ?.filter(i => i.item.isCategory)
                .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0))
                .map((cat, index) => (
                  <Draggable key={cat.item.id} draggableId={cat.item.id} index={index}>
                    {(providedCat) => (
                      <div
                        ref={providedCat.innerRef}
                        {...providedCat.draggableProps}
                        className="border p-3 rounded-md bg-white w-64"
                      >
                        <div {...providedCat.dragHandleProps} className="font-bold border-b mb-2">
                          {cat.item.name}
                          {cat.item.position !== undefined ? ` (${cat.item.position})` : ''}
                        </div>
                        <Droppable droppableId={cat.item.id} type="dish">
                          {(providedDish) => (
                            <div ref={providedDish.innerRef} {...providedDish.droppableProps}>
                              {assignedMenuItems
                                .filter(i => !i.item.isCategory && i.item.categoryId === cat.item.id)
                                .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0))
                                .map((dish, dishIndex) => (
                                  <Draggable
                                    key={dish.item.id}
                                    draggableId={dish.item.id}
                                    index={dishIndex}
                                  >
                                    {(providedDishItem) => (
                                      <div
                                        ref={providedDishItem.innerRef}
                                        {...providedDishItem.draggableProps}
                                        {...providedDishItem.dragHandleProps}
                                        className="p-2 border mb-1 bg-gray-50 rounded"
                                      >
                                        {dish.item.name} ({dish.item.position})
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                              {String(providedDish.placeholder)}
                            </div>
                          )}
                        </Droppable>
                      </div>
                    )}
                  </Draggable>
                ))}
              {String(provided.placeholder)}
            </div>
          )}

        </Droppable>
      </DragDropContext>
    </div>
  );
};
export default Aaa;
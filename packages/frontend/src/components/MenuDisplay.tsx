import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  addMenuAction,
  fetchAssignedMenuItems,
  sendMenuAction,
} from '../services/menuActionService';
import {
  AssignedMenuItem,
  MenuItem,
  MenuAction,
  AssignedMenuResponse,
  MenuActionType,
  User,
} from '../../../shared/src';
import ModalWithButton from './ModalWithButton';
import AddCategoryButton from './AddCategoryButton';
import ExportMenuButton from './ExportMenuButton';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';
import { useSendSocketMessage } from '../components/hooks/useSendSocketMessage';
import { useSocketListener } from '../components/hooks/useSocketListener';
import { useCategoryActions } from "./CategoryAction";
import { useDishActions } from './EditAndRemoveDish';

import AddDishForm from './AddDish/AddDishForm';

import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';
import i18n from '../i18n/i18n';





const MenuDisplay: React.FC = () => {
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const { t }: any = useTranslation();
  const { eventId } = useParams();
  const [createdBy, setCreatedBy] = useState<string | null>(null);
  const [assignedMenuItems, setAssignedMenuItems] = useState<
    AssignedMenuItem[] | null
  >(null);
  const [eventName, setEventName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const type: MenuActionType = 'add_dish';
  const [hoveredMeal, setHoveredMeal] = useState<null | {
    name: string;
    tags: string[];
    note: string;
  }>(null);

  const isCreator = createdBy === user?.id;
  const isAdmin = user?.role === 'administrator';
  const loggedInUserId = user ? user.id : '';

  const sendSocketMessage = useSendSocketMessage();
  const [showAddDishForm, setShowAddDishForm] = useState(false);


  // מאזין לעדכונים ב-WebSocket
  useSocketListener((items) => {
    setAssignedMenuItems(items);
  });

  const meals: MenuItem[] = [
    {
      id: '',
      name: 'ice cream',
      notes: 'ice cream vanil with peanuts',
      tags: ['milk', 'kosher', 'peanuts'],
      position: 0,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'mafrum',
      notes: 'exactly for shabat',
      tags: ['kosher', 'gluten'],
      position: 1,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'ravyoly',
      notes: 'ravyoly full of sweet potato',
      tags: ['milk', 'soya', 'eggs'],
      position: 2,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'ban',
      notes: 'Steamed bread stuffed with meat',
      tags: ['kosher', 'soya'],
      position: 3,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'pizza',
      notes: 'Crispy bread topped with tomato paste, yellow cheese and toppings of your choice.',
      tags: ['milk', 'kosher'],
      position: 4,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'nudels',
      notes: 'Noodles mixed with vegetables and meat stir-fried in a sweet sauce',
      tags: ['soya'],
      position: 4,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'fish and chips',
      notes: 'Fried fish pieces with chips',
      tags: ['kosher'],
      position: 5,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'pancake',
      notes: 'Soft fried pancakes with maple or chocolate sauce',
      tags: ['milk', 'eggs'],
      position: 5,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'Couscous with vegetables',
      notes: 'A classic Moroccan dish that no one dislikes',
      tags: ['Gluten', 'vegan'],
      position: 6,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'Meat borax',
      notes: 'Puff pastry stuffed with meat',
      tags: ['Gluten', 'vegan', 'kosher'],
      position: 7,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: 'spring chicken',
      notes: 'Chicken in sweet and sour sauce',
      tags: ['kosher'],
      position: 8,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Spaghetti Carbonara',
      notes: 'Classic Italian pasta with eggs, cheese, pancetta, and pepper',
      tags: ['kosher,eggs'],
      position: 9,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Beef Stroganoff',
      notes: 'Sautéed pieces of beef in a sour cream mushroom sauce, served over noodles.',
      tags: ['kosher,soya'],
      position: 10,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Caesar Salad ',
      notes: 'Romaine lettuce with croutons, Parmesan cheese, and Caesar dressing',
      tags: ['kosher,'],
      position: 11,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Miso Soup',
      notes: ' Traditional Japanese soup with tofu, seaweed, and miso paste',
      tags: ['eggs'],
      position: 12,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Falafel Wrap',
      notes: 'Fried chickpea balls wrapped in pita with salad and tahini sauce',
      tags: ['Gluten,kosher'],
      position: 13,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Chocolate Lava Cake',
      notes: ' Warm chocolate cake with a gooey melted center',
      tags: ['Gluten'],
      position: 14,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      id: '',
      name: 'Margherita Pizza',
      notes: 'Pizza topped with tomato, mozzarella, and fresh basil',
      tags: ['Gluten,kosher'],
      position: 15,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
        if (!eventId) return;
      } catch (err) {
        console.error(err);
      }
    };
    getUser();
  }, [eventId]);

  // טעינת התפריט
  const loadMenu = async () => {
    if (!eventId) return;
    setLoading(true);
    setError(null);
    try {
      const response: AssignedMenuResponse = await fetchAssignedMenuItems(eventId);
      setAssignedMenuItems(response.assignedMenuItems);
      setEventName(response.eventName || null);
      setCreatedBy(response.eventCreatorID || null);

    } catch (err: any) {
      setError(err.message || t('MenuDisplay.error_loading'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, [eventId, t]);


  const { handleDelete, handleEdit } = useCategoryActions({
    eventId: eventId || '',
    userId: user?.id || '',
    assignedMenuItems: assignedMenuItems ?? [], // <- אם null => []
    setAssignedMenuItems: setAssignedMenuItems as React.Dispatch<React.SetStateAction<AssignedMenuItem[]>>, // <- טיפוס ברור
    t,
    isOwner: loggedInUserId === createdBy
  });

  const createMenuActionObject = (
    actionType: 'assign_dish' | 'unassign_dish',
  )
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
      assignedTo: assignedUserId ?? undefined,
      categoryId: item.categoryId,
      position: item.position,
      newPosition: 0,
      isCategory: item.isCategory,
    },
  });




  const { send: sendSocket } = useSendSocketMessage();
  const { handleEditDish, handleDeleteDish } = useDishActions({
    userId: loggedInUserId,
    eventId: eventId!,
    t
  });

const handleDropOnCategory = async (
    e: React.DragEvent<HTMLDivElement>,
    categoryId: string
  ) => {
    e.preventDefault();
    const mealName = e.dataTransfer.getData("text/plain");
    const meal = meals.find(m => m.name === mealName);
    if (!meal || !user) return;
    const action: MenuAction = {
      id: "",
      eventId: eventId!,
      userId: user.id,
      actionType: type,
      timestamp: meal.createdAt,
      actionData: {
        itemId: '',
        name: meal.name,
        notes: meal.notes,
        tags: meal.tags,
        assignedTo: user.id,
        categoryId,
        position: meal.position,
        newPosition: 0,
        isCategory: false
      }
    };
    try {
      await sendMenuAction(action, user.id);
      sendSocketMessage.send({
        type: 'dish',
        action: 'add',
        payload: {
          ...action.actionData,
          itemId: action.actionData.itemId!,
          assignedUser: {
            id: user.id,
            name: user.name
          }
        }
      });
    } catch (err) {
      console.error("שגיאה בהוספת מנה בגרירה:", err);
    }
  };

    // טיפול בגרירה
    const onDragEnd = async (result: DropResult) => {
      if (!result.destination || !assignedMenuItems || !user) return;

      const { destination, source, draggableId, type } = result;

      if (
        destination.droppableId === source.droppableId &&
        destination.index === source.index
      )
        return;

      const updated = [...assignedMenuItems];

      if (type === 'dish') {
        // מוודא שהמנה נגררת רק בתוך אותה קטגוריה
        if (destination.droppableId !== source.droppableId) {
          const errorDiv = document.createElement('div');
          errorDiv.className = `
  fixed bottom-6 left-1/2 transform -translate-x-1/2
  bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg
  text-sm font-medium z-50 pointer-events-none
`;
          errorDiv.innerText = t('MenuDisplay.error_drag_dish');
          document.body.appendChild(errorDiv);

          setTimeout(() => {
            errorDiv.remove();
          }, 3000);


          return;
        }

        try {
          // שינוי: קבלת המנה שנוצרה מהשרת (כולל ID)
          const newItemData = await addMenuAction(action);


          const newItem: AssignedMenuItem = {
            assignedUser: user,
            item: {
              ...meal,
              id: action.actionData.itemId || action.id || '',
              categoryId,
            },
          };

          sendSocket({
            type: 'dish',
            action: 'add',
            payload: {
              name: action.actionData.name,
              position: action.actionData.position,
              assignedUser: {
                id: loggedInUserId,
                name: loggedInUserId
              }
            }
          });
          // 🟢 שידור WebSocket לצד ה־Client!
          sendSocket({
            type: 'dish',
            action: 'add',
            payload: {
              name: action.actionData.name,
              position: action.actionData.position,
              assignedUser: {
                id: action.userId,
                name: action.userId
              }
            }
          });

        } catch (err) {
          console.error("שגיאה בהוספת מנה בגרירה:", err);
          const categoryId = source.droppableId;
          const dishesInCategory = updated
            .filter((i) => !i.item.isCategory && i.item.categoryId === categoryId)
            .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

          const draggedIndex = source.index;
          const targetIndex = destination.index;

          const originalPositions = dishesInCategory.map((d) => d.item.position ?? 0);

          // סידור מחדש במערך
          const [movedItem] = dishesInCategory.splice(draggedIndex, 1);
          dishesInCategory.splice(targetIndex, 0, movedItem);

          // מחזיר את המיקומים המקוריים על מנת לא לשנות אותם (לשלוח רק לשרת)
          dishesInCategory.forEach((dish, index) => {
            dish.item.position = originalPositions[index];
          });

          // עדכון הסטייט עם המיקומים החדשים
          const newAssigned = updated.map((i) => {
            const found = dishesInCategory.find((d) => d.item.id === i.item.id);
            return found ? { ...i, item: { ...i.item, position: found.item.position } } : i;
          });

          setAssignedMenuItems(newAssigned);

          // יצירת ושליחת הפעולה לשרת
          const oldPosition = originalPositions[draggedIndex];
          const newPosition = originalPositions[targetIndex];
          const action = buildMenuAction(movedItem.item, oldPosition, newPosition);
          try {
            await sendMenuAction(action);
          } catch (err) {
            console.error('שגיאה בשליחת עדכון גרירה:', err);
          }
        }

        if (type === 'category') {
          // גרירת קטגוריות אופקית

          const categories = updated
            .filter((i) => i.item.isCategory)
            .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

          const draggedIndex = categories.findIndex((i) => i.item.id === draggableId);
          if (draggedIndex === -1) return;

          const [movedCategory] = categories.splice(draggedIndex, 1);
          categories.splice(destination.index, 0, movedCategory);

          const originalPositions = categories
            .map((cat) => cat.item.position ?? 0)
            .sort((a, b) => a - b);

          // מעדכן מיקומים בסטייט בלי קפיצות
          const categoriesWithNewPositions = categories.map((cat, index) => ({
            ...cat,
            item: {
              ...cat.item,
              position: originalPositions[index],
            },
          }));

          const newAssigned = updated.map((i) => {
            if (!i.item.isCategory) return i;
            const updatedCat = categoriesWithNewPositions.find((c) => c.item.id === i.item.id);
            return updatedCat ?? i;
          });

          setAssignedMenuItems(newAssigned);

          const oldPosition = movedCategory.item.position ?? 0;
          const newPosition =
            categoriesWithNewPositions.find((c) => c.item.id === movedCategory.item.id)
              ?.item.position ?? oldPosition;

          const action = buildMenuAction(movedCategory.item, oldPosition, newPosition);

          try {
            await sendMenuAction(action);
          } catch (err) {
            console.error('שגיאה בשליחת עדכון גרירת קטגוריה:', err);
          }
        }
      };

      if (loading) {
        return (
          <div className="flex flex-col justify-center items-center h-40 gap-2">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            <span className="text-gray-500 text-sm">
              {t('MenuDisplay.loading')}
            </span>
          </div>
        );
      }
      //שליטה בהסתרה ובהצגה של המנות המומלצות כאשר לוחצים על הכפתור

      const toggleSuggestions = () => {
        setShowSuggestions(prev => !prev);
      };

      const handleHover = (nameMeal: string) => {
        const meal = meals.find((item) => item.name === nameMeal);
        if (meal)
          setHoveredMeal({ name: meal.name, tags: meal.tags, note: meal.notes || '' });
      };
      //אם אני לא על המנה הפרטים לא יופיעו
      const handleLeave = () => {
        setHoveredMeal(null);
      };

      if (error)
        return <div className="p-6 text-red-600 font-bold">{error}</div>;
      // const categories = assignedMenuItems?.filter((e) => e.item.isCategory).map((e) => e.item);
      // const dishes = assignedMenuItems?.filter((e) => !e.item.isCategory);

      if (!assignedMenuItems) {
        return (
          <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
            <div className="p-6 text-gray-600 text-center">
              {t('MenuDisplay.no_items')}
            </div>
          </main>
        );
      }

      // בדיקה אם יש מנות
      const hasItems = assignedMenuItems.length > 0;

      // מפריד קטגוריות ומנות
      const categories = assignedMenuItems
        .filter((e) => e.item.isCategory)
        .map((e) => e.item)
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
      const dishes = assignedMenuItems
        .filter((e) => !e.item.isCategory)
        .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

      return (
        <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
          {/* כפתור ייצוא וראשית */}
          <div className={`absolute ${i18n.language === 'he' ? 'right-0 mr-6' : 'left-0 ml-6'}`}>
            <ExportMenuButton eventId={eventId ?? ''} eventName={eventName ?? ''} />
          </div>

          <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
            {t('MenuDisplay.title')}
            {eventName && <span className="font-medium text-gray-500"> {eventName}</span>}
          </h1>
          <div
            className={`flex ${t('language') === 'he' ? 'justify-start' : 'justify-end'
              } mb-4`}
          >

          </div>
          --------------------------------------------------------------------------------------------
          <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
            {t('MenuDisplay.title')}
            {eventName && (
              <span className="font-medium text-gray-500"> {eventName}</span>
            )}
          </h1>
          <div
            className={`flex ${t('language') === 'he' ? 'justify-start' : 'justify-end'} mb-4`}
          >
            {loggedInUserId === createdBy && (
              <AddCategoryButton assignedMenuItemsProps={assignedMenuItems}
              />
            )}
          </div>
          {!assignedMenuItems || assignedMenuItems.length === 0 ? (
            <div className="p-6 text-gray-600">
              {t('MenuDisplay.no_items')}
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6">
              {/* מנות מומלצות */}
              <div className="md:hidden fixed top-2 right-2 z-50 cursor-pointer" onClick={toggleSuggestions}>
                🍽️</div>
              <div
                className={`
      w-full
      bg-white
      shadow-md
      rounded-2xl
      border border-gray-200
      z-50
      p-2
      lg:w-[20%]
      lg:p-4
      /* במסך קטן – רכיב קבוע בתחתית */
      fixed bottom-0 left-0 right-0
      /* בטאבלט – רכיב נמוך עם גלילה פנימית */
       max-h-[120px] md:overflow-y-auto
      /* במסך גדול – רכיב סטיקי עם גלילה */
      lg:sticky lg:top-4 lg:max-h-[80vh] lg:overflow-y-auto
    `}
              >
                {/* כותרת */}
                <label className="block font-bold text-sm lg:text-base text-green-600 mb-3 bg-white sticky top-0 z-10 px-3 py-2 border-2 border-green-400 rounded-md shadow-sm">
                  {t('Menu suggestions.title')}
                </label>
                {/* רשימת מנות */}
                <ul
                  className={`
        gap-2
        grid grid-cols-2 sm:grid-cols-3 text-xs
        lg:flex lg:flex-col lg:text-sm
      `}
                >
                  {meals.map((meal) => (
                    <li
                      key={meal.name}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text/plain", meal.name)}
                      onMouseEnter={() => handleHover(meal.name)}
                      onMouseLeave={handleLeave}
                      className={`
            relative
            bg-slate-100
            px-2 py-1
            lg:px-3 lg:py-2
            rounded-lg
            border
            text-blue-600
            font-medium
            shadow-sm
            cursor-grab
            text-xs lg:text-sm
          `}
                    >
                      {meal.name}
                      {hoveredMeal?.name === meal.name && (
                        <div className="absolute top-full left-0 mt-2 bg-white border p-2 rounded-md text-xs text-gray-800 shadow-lg min-w-[150px] z-50">
                          <strong>Tags:</strong> {hoveredMeal.tags.join(", ")}<br />
                          <strong>Note:</strong> {hoveredMeal.note}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              {/* קטגוריות עם גלילה אופקית */}
              {/* <div className="flex-1 overflow-x-auto">
            <div className="flex flex-nowrap gap-4"> */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-4">
                  {categories?.map(category => {
                    const categoryDishes = dishes
                      ?.filter(d => d.item.categoryId === category.id)
                      .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));
                    return (
                      <div
                        key={category.id}
                        className="w-[90vw] md:w-[45vw] lg:w-[calc(50%-1rem)] shrink-0 p-4 bg-white shadow-md rounded-2xl border border-gray-200"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDropOnCategory(e, category.id)}
                      >
                        <div className="flex flex-col items-center mb-4 border-b pb-3 space-y-2">
                          <h2 className="text-xl md:text-2xl font-bold text-gray-700">{category.name}</h2>
                          {loggedInUserId === createdBy && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEdit(category.id, category.name)}
                                className="px-4 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-semibold hover:bg-blue-200 transition"
                              >
                                {t('category.edit')}
                              </button>
                              <button
                                onClick={() => handleDelete(category.id, category.name)}
                                className="px-4 py-1.5 rounded-lg bg-red-100 text-red-700 font-semibold hover:bg-red-200 transition"
                              >
                                {t('category.delete')}
                              </button>
                            </div>
                          )}
                        </div>

                        {categoryDishes?.length === 0 ? (
                          <p className="text-sm text-gray-400 italic">
                            {t('MenuDisplay.no_dishes_in_category')}
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {categoryDishes?.map(({ item, assignedUser }) => (
                              <div
                                key={item.id}
                                className="flex justify-between items-center px-3 py-2 rounded-lg border bg-gray-50 hover:bg-gray-100 transition text-sm"
                              >
                                <div className="flex-1">
                                  <span className="font-medium text-gray-800 block">{item.name}</span>
                                  {item.notes && <p className="text-xs text-gray-500 mt-1">{item.notes}</p>}
                                  {item.tags.length > 0 && (
                                    <div className="mt-1 flex flex-wrap gap-1">
                                      {item.tags.map((tag, idx) => (
                                        <span key={idx} className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
                                      ))}
                                    </div>
                                  )}
                                  <span className="text-xs text-gray-500 block mt-2">
                                    {assignedUser?.name || t('MenuDisplay.not_assigned')}
                                  </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                  {loggedInUserId === createdBy && (
                                    <>
                                      <button
                                        onClick={() => handleEditDish(item)}
                                        className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                                      >
                                        {t('MenuDisplay.editdish')}
                                      </button>
                                      <button
                                        onClick={() => handleDeleteDish(item)}
                                        className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                                      >
                                        {t('MenuDisplay.removedish')}
                                      </button>
                                    </>
                                  )}
                                  {!assignedUser && user && (
                                    <button
                                      onClick={async () => {
                                        const action = createMenuActionObject('assign_dish', item, user.id);
                                        try {
                                          await sendMenuAction(action);
                                          setAssignedMenuItems(prev => prev!.map(i =>
                                            i.item.id === item.id ? { ...i, assignedUser: user } : i
                                          ));
                                        } catch (err) {
                                          console.error('שגיאה בשיבוץ:', err);
                                        }
                                      }}
                                      className="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                                    >
                                      {t('MenuDisplay.assign_to_user')}
                                    </button>
                                  )}
                                  {assignedUser?.id === loggedInUserId && (
                                    <button
                                      onClick={async () => {
                                        const action = createMenuActionObject('unassign_dish', item, null);
                                        try {
                                          await sendMenuAction(action);
                                          setAssignedMenuItems(prev => prev!.map(i =>
                                            i.item.id === item.id ? { ...i, assignedUser: undefined } : i
                                          ));
                                        } catch (err) {
                                          console.error('שגיאה בשחרור:', err);
                                        }
                                      }}
                                      className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                    >
                                      {t('MenuDisplay.unassign')}
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          --------------------------------------------------------------------------------------------
          {showAddDishForm && (
            <AddDishForm
              onClose={() => setShowAddDishForm(false)}
              onDishAdded={(dish) => {
                console.log('מנה נוספה:', dish);
                // אם את רוצה לרענן את הרשימה:
                loadMenu();
              }}
              categories={assignedMenuItems}
            />
          )}

          {hasItems && (
            <button
              onClick={() => setShowAddDishForm(true)}
              style={{
                marginTop: '20px',
                padding: '8px 16px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >


              {t('MenuDisplay.add_dish')}
            </button>
          )}
          {/* כפתור הוספת קטגוריה */}
          <div className={`flex ${t('language') === 'he' ? 'justify-start' : 'justify-end'} mb-4`}>
            {loggedInUserId === createdBy && (
              <AddCategoryButton
                // refresh={(assignedMenuItem: AssignedMenuItem) =>
                //   setAssignedMenuItems((prev) =>
                //     prev ? [...prev, assignedMenuItem] : [assignedMenuItem]
                //   )
                // }
                assignedMenuItemsProps={assignedMenuItems}
              />
            )}
          </div>
          <DragDropContext onDragEnd={onDragEnd}>
            { }
            <Droppable droppableId="categories"

              type="category">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex flex-col gap-6"
                >
                  {categories.map((category, catIndex) => {
                    // כל המנות של הקטגוריה
                    const categoryDishes = assignedMenuItems
                      ?.filter(
                        (d) =>
                          !d.item.isCategory && d.item.categoryId === category.id
                      )
                      .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

                    return (
                      <Draggable
                        key={category.id}
                        draggableId={category.id}
                        index={catIndex}
                        isDragDisabled={!isCreator && !isAdmin}
                      >
                        {(providedCat) => (
                          <div
                            ref={providedCat.innerRef}
                            {...providedCat.draggableProps}
                            className="w-full p-4 bg-white shadow-sm rounded-xl border border-gray-200"

                          >
                            {/* ידית גרירה לכותרת הקטגוריה */}
                            <div
                              {...providedCat.dragHandleProps}
                              className="cursor-grab"
                            >
                              <h2 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-1">
                                {category.name}
                              </h2>
                            </div>

                            {/* מנות בתוך קטגוריה - גרירה אנכית */}
                            <Droppable
                              droppableId={category.id}
                              // direction="vertical"
                              type="dish"
                            >
                              {(providedDish) => (
                                <div
                                  ref={providedDish.innerRef}
                                  {...providedDish.droppableProps}
                                  className="space-y-3"
                                >
                                  {categoryDishes?.map(({ item, assignedUser }, dishIndex) => {
                                    const isAssigned = !!assignedUser;
                                    const isMine = assignedUser?.id === loggedInUserId;

                                    return (
                                      <Draggable
                                        key={item.id}
                                        draggableId={item.id}
                                        index={dishIndex}
                                        isDragDisabled={!isCreator && !isAdmin}
                                      >
                                        {(providedDishItem) => (
                                          <div
                                            ref={providedDishItem.innerRef}
                                            {...providedDishItem.draggableProps}
                                            {...providedDishItem.dragHandleProps}
                                            //  className="flex justify-between items-center px-3 py-2 rounded-md border bg-gray-50 hover:bg-gray-100 text-sm"
                                            className="flex flex-col sm:flex-row sm:items-start gap-4 px-4 py-3 rounded-md border bg-white hover:bg-gray-50 text-sm transition"

                                          >
                                            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
                                              <div className="flex-1">
                                                <span className="text-base font-medium text-gray-800">
                                                  {item.name}
                                                </span>
                                                {item.notes && (
                                                  <p className="text-sm text-gray-500 mt-1">
                                                    {item.notes}

                                                  </p>
                                                )}

                                                {item.tags.length > 0 && (
                                                  <div className="mt-1 flex flex-wrap gap-1">
                                                    {item.tags.map((tag, idx) => (
                                                      <span
                                                        key={idx}
                                                        className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
                                                      >
                                                        {tag}
                                                      </span>
                                                    ))}
                                                  </div>
                                                )}
                                                <span className="text-sm text-gray-500 block mt-2">
                                                  {isMine && user?.name
                                                    ? user.name
                                                    : assignedUser?.name || t('MenuDisplay.not_assigned')}
                                                </span>
                                              </div>

                                              <div
                                                style={{
                                                  textAlign: 'center',
                                                  marginRight: '20px',
                                                }}
                                              >
                                                <div
                                                  style={{
                                                    padding: '10px 20px',
                                                    border: 'none',
                                                    borderRadius: '8px',
                                                    backgroundColor: '#eaf3ff',
                                                    color: '#0056b3',
                                                    fontWeight: 'bold',
                                                    fontSize: '16px',
                                                    cursor: 'pointer',
                                                    transition: 'background-color 0.2s',
                                                    boxShadow:
                                                      '0 2px 4px rgba(0, 0, 0, 0.1)',
                                                  }}
                                                >

                                                </div>
                                                <div
                                                  style={{
                                                    padding: '10px 20px',
                                                    border: 'none',
                                                    borderRadius: '8px',
                                                    backgroundColor: '#fcebea',
                                                    color: '#a94442',
                                                    fontWeight: 'bold',
                                                    fontSize: '16px',
                                                    cursor: 'pointer',
                                                    transition: 'background-color 0.2s',
                                                    boxShadow:
                                                      '0 2px 4px rgba(0, 0, 0, 0.1)',
                                                  }}
                                                >

                                                </div>
                                              </div>

                                              <div className="flex gap-2">
                                                {!isAssigned && user && (
                                                  <button
                                                    onClick={async () => {
                                                      const action: MenuAction = {
                                                        id: '',
                                                        eventId: eventId!,
                                                        userId: user.id,
                                                        actionType: 'assign_dish',
                                                        timestamp: new Date(),
                                                        actionData: {
                                                          itemId: item.id,
                                                          name: item.name,
                                                          notes: item.notes,
                                                          tags: item.tags,
                                                          assignedTo: user.id,
                                                          categoryId: item.categoryId,
                                                          position: item.position,
                                                          newPosition: 0,
                                                          isCategory: false,
                                                        },
                                                      };
                                                      try {
                                                        await sendMenuAction(action);
                                                        sendSocketMessage.send({
                                                          type: 'dish',
                                                          action: 'assign',
                                                          payload: {
                                                            itemId: item.id,
                                                            assignedUser: {
                                                              id: user.id,
                                                              name: user.name,
                                                            },
                                                          },
                                                        });
                                                      } catch (err) {
                                                        console.error('שגיאה בשיבוץ:', err);
                                                      }
                                                    }}
                                                    className="px-4 py-1.5 text-sm rounded-md font-medium bg-green-600 hover:bg-green-700 text-white"
                                                  >
                                                    {t('MenuDisplay.assign_to_user')}
                                                  </button>
                                                )}
                                                {isAssigned && isMine && (
                                                  <button
                                                    onClick={async () => {
                                                      const action: MenuAction = {
                                                        id: '',
                                                        eventId: eventId!,
                                                        userId: user ? user.id : "",
                                                        actionType: 'unassign_dish',
                                                        timestamp: new Date(),
                                                        actionData: {
                                                          itemId: item.id,
                                                          name: item.name,
                                                          notes: item.notes,
                                                          tags: item.tags,
                                                          assignedTo: undefined,
                                                          categoryId: item.categoryId,
                                                          position: item.position,
                                                          newPosition: 0,
                                                          isCategory: false,
                                                        },
                                                      };
                                                      try {
                                                        await sendMenuAction(action);
                                                        sendSocketMessage.send({
                                                          type: 'dish',
                                                          action: 'unassign',
                                                          payload: {
                                                            itemId: item.id,
                                                          },
                                                        });
                                                      } catch (err) {
                                                        console.error('שגיאה בשחרור:', err);
                                                      }
                                                    }}
                                                    className="px-4 py-1.5 text-sm rounded-md font-medium bg-red-500 hover:bg-red-600 text-white"
                                                  >
                                                    {t('MenuDisplay.unassign')}
                                                  </button>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </Draggable>
                                    );
                                  })}
                                  {providedDish.placeholder}
                                </div>
                              )}
                            </Droppable>
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
          {/* אם אין מנות, מציגה הודעה מתאימה */}
          {!hasItems && (
            <div className="text-lg text-gray-600 text-center mt-0 pt-2">
              {t('MenuDisplay.no_items')}
            </div>

          )}

        </main>
      );

    };

  }
      export default MenuDisplay;


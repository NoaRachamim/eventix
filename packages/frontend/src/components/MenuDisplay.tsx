import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AssignedMenuItem,
  MenuItem,
  MenuAction,
  AssignedMenuResponse,
  MenuActionType,
  User,} from '../../../shared/src';
import {
  fetchAssignedMenuItems,
  sendMenuAction,
} from '../services/menuActionService';
import FronRemovebutton from './FrontRemoveDish';
import FrontEditDishForm from './FrontEditDish';
import ModalWithButton from './ModalWithButton';
import AddCategoryButton from './AddCategoryButton';
import ExportMenuButton from './ExportMenuButton';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';
import { useSendSocketMessage } from '../components/hooks/useSendSocketMessage';
import { useSocketListener } from '../components/hooks/useSocketListener';
import eventService from '../services/eventsService';
import AddDishForm from './AddDish/AddDishForm';

import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';

const MenuDisplay: React.FC = () => {
  const { t, i18n }: any = useTranslation();
  const { eventId } = useParams();
  const [createdBy, setCreatedBy] = useState<string | null>(null);
  const [assignedMenuItems, setAssignedMenuItems] = useState<
    AssignedMenuItem[] | null
  >(null);
  const [eventName, setEventName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const isCreator = createdBy === user?.id;
  const isAdmin = user?.role === 'administrator';

  const type: MenuActionType = "add_dish";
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
  const loggedInUserId = user ? user.id : '';

  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
        if (!eventId) return;
       
        console.log(createdBy,"createdBy");
    
        console.log(currentUser.id,"currentUser.id");
      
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
      newPosition,
      isCategory: item.isCategory,
      categoryId: item.categoryId,
    },
  });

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
        alert(t('MenuDisplay.error_drag_dish'));
        return;
      }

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
        <span className="text-gray-500 text-sm">{t('MenuDisplay.loading')}</span>
      </div>
    );
  }

  if (error) return <div className="p-6 text-red-600">{error}</div>;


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
        {loggedInUserId === createdBy && (
          <AddCategoryButton
            refresh={(assignedMenuItem: AssignedMenuItem) =>
              setAssignedMenuItems((prev) =>
                prev ? [...prev, assignedMenuItem] : [assignedMenuItem]
              )
            }
            assignedMenuItemsProps={assignedMenuItems}
          />
        )}
      </div>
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
  + הוסף מנה
</button>

    {/* כפתור הוספת קטגוריה */}
    <div className={`flex ${t('language') === 'he' ? 'justify-start' : 'justify-end'} mb-4`}>
      {loggedInUserId === createdBy && (
        <AddCategoryButton
          refresh={(assignedMenuItem: AssignedMenuItem) =>
            setAssignedMenuItems((prev) =>
              prev ? [...prev, assignedMenuItem] : [assignedMenuItem]
            )
          }
          assignedMenuItemsProps={assignedMenuItems}
        />
      )}
    </div>
      <DragDropContext onDragEnd={onDragEnd}>
        {}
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
                                              <ModalWithButton buttonLabel="עדכן מנה">
                                                <FrontEditDishForm
                                                  dish={item}
                                                  eventId={eventId!}
                                                  userId={user?.id || ''}
                                                />
                                              </ModalWithButton>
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
                                              <ModalWithButton buttonLabel="מחק מנה">
                                                <FronRemovebutton
                                                  dish={item}
                                                  eventId={eventId!}
                                                  userId={user?.id || ''}
                                                />
                                              </ModalWithButton>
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

export default MenuDisplay;





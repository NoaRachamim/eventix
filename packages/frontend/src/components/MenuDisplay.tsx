// import React, { useState, useEffect } from 'react';
// import { AssignedMenuItem, MenuItem, MenuAction, User, MenuActionType } from '../../../shared/src';
// import { useTranslation } from 'react-i18next';
// import { fetchAssignedMenuItems, sendMenuAction } from '../services/menuActionService';
// import FronRemovebutton from './FrontRemoveDish';
// import FrontEditDishForm from './FrontEditDish';
// import ModalWithButton from './ModalWithButton';
// import { fetchAuthenticatedUser } from '../services/usersService';
// import { useParams } from 'react-router-dom';
// import AddCategoryButton from './AddCategoryButton';
// import eventService from '../services/eventsService';
// import { useSendSocketMessage } from '../components/hooks/useSendSocketMessage';
// import { useSocketListener } from '../components/hooks/useSocketListener';
// import { UseHandleMenuActionFunction } from '../services/apiServices';
// import { textAlign } from '@mui/system';

// const MenuDisplay: React.FC = () => {
//   const { t }: any = useTranslation();
//   const { eventId } = useParams();
//   const [createdBy, setCreatedBy] = useState<string | null>(null);
//   const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
//   const [eventName, setEventName] = useState<string | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   const [user, setUser] = useState<User | null>(null);
//   const type: MenuActionType = "add_dish";
//   const [hoveredMeal, setHoveredMeal] = useState<null | { name: string, tags: string[], note: string }>(null);
//   const sendSocketMessage = useSendSocketMessage();

//   // ✅ מאזין לעדכונים מהשרת
//   useSocketListener((items) => {
//     console.log("📡 WebSocket message received");
//     setAssignedMenuItems(items);
//   });

//   const meals: MenuItem[] = [
//     {
//       id: '',
//       name: 'ice cream',
//       notes: 'ice cream vanil with peanuts',
//       tags: ['milk', 'kosher', 'peanuts'],
//       position: 0,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'mafrum',
//       notes: 'exactly for shabat',
//       tags: ['kosher', 'gluten'],
//       position: 1,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'ravyoly',
//       notes: 'ravyoly full of sweet potato',
//       tags: ['milk', 'soya', 'eggs'],
//       position: 2,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'ban',
//       notes: 'Steamed bread stuffed with meat',
//       tags: ['kosher', 'soya'],
//       position: 3,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'pizza',
//       notes: 'Crispy bread topped with tomato paste, yellow cheese and toppings of your choice.',
//       tags: ['milk', 'kosher'],
//       position: 4,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'nudels',
//       notes: 'Noodles mixed with vegetables and meat stir-fried in a sweet sauce',
//       tags: ['soya'],
//       position: 4,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'fish and chips',
//       notes: 'Fried fish pieces with chips',
//       tags: ['kosher'],
//       position: 5,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'pancake',
//       notes: 'Soft fried pancakes with maple or chocolate sauce',
//       tags: ['milk', 'eggs'],
//       position: 5,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'Couscous with vegetables',
//       notes: 'A classic Moroccan dish that no one dislikes',
//       tags: ['Gluten', 'vegan'],
//       position: 6,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'Meat borax',
//       notes: 'Puff pastry stuffed with meat',
//       tags: ['Gluten', 'vegan', 'kosher'],
//       position: 7,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     },
//     {
//       id: '',
//       name: 'spring chicken',
//       notes: 'Chicken in sweet and sour sauce',
//       tags: ['kosher'],
//       position: 8,
//       isCategory: false,
//       createdAt: new Date(),
//       updatedAt: new Date()
//     }
//   ];
//   const loggedInUserId = user ? user.id : '';
//   const refreshItems = (assignedMenuItem: AssignedMenuItem) => {
//     setAssignedMenuItems(prevItems =>
//       prevItems ? [...prevItems, assignedMenuItem] : [assignedMenuItem]
//     );
//   };

//   useEffect(() => {
//     const getUser = async () => {
//       try {
//         const currentUser = await fetchAuthenticatedUser();
//         setUser(currentUser);
//         const data = await eventService.getEventById(eventId ? eventId : "",false);
//         console.log(data);
//         setCreatedBy(data.createdBy);
//       } catch (error) {
//         console.error('Failed to fetch user:', error);
//       }
//     };
//     getUser();
//   }, []);

//   const loadMenu = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await fetchAssignedMenuItems(eventId);
//       setAssignedMenuItems(response.assignedMenuItems);
//       setEventName(response.eventName || null);
//     } catch (err: any) {
//       console.error('Error loading menu:', err);
//       setError(err.message || t('MenuDisplay.error_loading'));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!eventId) {
//       setError(t('MenuDisplay.no_event_id'));
//       return;
//     }
//     loadMenu();
//   }, [eventId]);

//   const createMenuActionObject = (
//     actionType: 'assign_dish' | 'unassign_dish',
//     item: MenuItem,
//     assignedUserId: string | null
//   ): MenuAction => ({
//     id:"",
//     eventId: eventId || '',
//     userId: loggedInUserId,
//     actionType,
//     timestamp: new Date(),
//     actionData: {
//       itemId: item.id,
//       name: item.name,
//       notes: item.notes,
//       tags: item.tags,
//       assignedTo: assignedUserId || undefined,
//       categoryId: item.categoryId,
//       position: item.position,
//       newPosition: 0,
//       isCategory: item.isCategory
//     }
//   });

//   const handleDropOnCategory = async (
//     e: React.DragEvent<HTMLDivElement>,
//     categoryId: string
//   ) => {
//     e.preventDefault();
//     const mealName = e.dataTransfer.getData("text/plain");

//     const meal = meals.find(m => m.name === mealName);
//     if (!meal || !user) return;

//     const action: MenuAction = {
//       id:"",
//       eventId: eventId!,
//       userId: user.id,
//       actionType: type,
//       timestamp: meal.createdAt,
//       actionData: {
//         itemId: '',
//         name: meal.name,
//         notes: meal.notes,
//         tags: meal.tags,
//         assignedTo: user.id,
//         categoryId,
//         position: meal.position,
//         newPosition: 0,
//         isCategory: false
//       }
//     };

//     try {
//       await sendMenuAction(action, user.id);
//       sendSocketMessage.send({
//         type: 'dish',
//         action: 'add',
//         payload: {
//           ...action.actionData,
//           itemId: action.actionData.itemId!,
//           assignedUser: {
//             id: user.id,
//             name: user.name
//           }
//         }
//       });
//     } catch (err) {
//       console.error("שגיאה בהוספת מנה בגרירה:", err);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col justify-center items-center h-40 gap-2">
//         <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
//         <span className="text-gray-500 text-sm">{t('MenuDisplay.loading')}</span>
//       </div>
//     );
//   }

//   const handleHover = (nameMeal: string) => {
//     const meal = meals.find((item) => item.name === nameMeal);
//     if (meal)
//       setHoveredMeal({ name: meal.name, tags: meal.tags, note: meal.notes || '' });
//   };

//   const handleLeave = () => {
//     setHoveredMeal(null);
//   };

//   if (error) return <div className="p-6 text-red-600">{error}</div>;

//   const categories = assignedMenuItems?.filter(e => e.item.isCategory).map(e => e.item);
//   const dishes = assignedMenuItems?.filter(e => !e.item.isCategory);
//  return (
//   <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
//     <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
//       {t('MenuDisplay.title')}
//       {eventName && (
//         <span className="font-medium text-gray-500"> {eventName}</span>
//       )}
//     </h1>
// {/* כפתור הוספת קטגוריה */}
//         <div
//           className={`flex ${
//             t('language') === 'he' ? 'justify-start' : 'justify-end'
//           } mb-4`}
//         >
//           {loggedInUserId === createdBy && (
//             <AddCategoryButton
//               refresh={refreshItems}
//               assignedMenuItemsProps={assignedMenuItems}
//             />
//           )}
//         </div>


//     {!assignedMenuItems || assignedMenuItems.length === 0 ? (
//       <div className="p-6 text-gray-600">
//         {t('MenuDisplay.no_items')}
//       </div>
//     ) : (
//       <>

//         {/* תצוגת הקטגוריות */}
//         <div className="flex flex-wrap gap-6">
//           {categories?.map((category) => {
//             const categoryDishes = dishes
//               ?.filter((d) => d.item.categoryId === category.id)
//               .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

//             return (
//               <div
//                 key={category.id}
//                 className="w-full lg:w-[calc(33%-1rem)] p-5 bg-white shadow-md rounded-2xl border border-gray-200"
//                 onDragOver={(e) => e.preventDefault()}
//                 onDrop={(e) => handleDropOnCategory(e, category.id)}
//               >
//                 <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">
//                   {category.name}
//                 </h2>

//                 {categoryDishes?.length === 0 ? (
//                   <p className="text-sm text-gray-400 italic">
//                     {t('MenuDisplay.no_dishes_in_category')}
//                   </p>
//                 ) : (
//                   <div className="space-y-3">
//                     {categoryDishes?.map(({ item, assignedUser }) => {
//                       const isAssigned = !!assignedUser;
//                       const isMine = assignedUser?.id === loggedInUserId;

//                       return (
//                         <div
//                           key={item.id}
//                           className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition"
//                         >
//                           <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
//                             <div className="flex-1">
//                               <span className="text-base font-medium text-gray-800">
//                                 {item.name}
//                               </span>
//                               {item.notes && (
//                                 <p className="text-sm text-gray-500 mt-1">
//                                   {item.notes}
//                                 </p>
//                               )}
//                               {item.tags.length > 0 && (
//                                 <div className="mt-1 flex flex-wrap gap-1">
//                                   {item.tags.map((tag, idx) => (
//                                     <span
//                                       key={idx}
//                                       className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
//                                     >
//                                       {tag}
//                                     </span>
//                                   ))}
//                                 </div>
//                               )}

//                               {/* הצגת שם משובץ — מתעדכן מיידית */}
//                               <span className="text-sm text-gray-500 block mt-2">
//                                 {isMine && user?.name
//                                   ? user.name
//                                   : assignedUser?.name ||
//                                     t('MenuDisplay.not_assigned')}
//                               </span>

//                               {/* כפתורים מעוצבים */}
//                               <div
//                                 style={{
//                                   textAlign: 'center',
//                                   marginRight: '20px',
//                                 }}
//                               >
//                                 <div
//                                   style={{
//                                     padding: '10px 20px',
//                                     border: 'none',
//                                     borderRadius: '8px',
//                                     backgroundColor: '#eaf3ff',
//                                     color: '#0056b3',
//                                     fontWeight: 'bold',
//                                     fontSize: '16px',
//                                     cursor: 'pointer',
//                                     transition: 'background-color 0.2s',
//                                     boxShadow:
//                                       '0 2px 4px rgba(0, 0, 0, 0.1)',
//                                   }}
//                                 >
//                                   <ModalWithButton buttonLabel="עדכן מנה">
//                                     <FrontEditDishForm
//                                       dish={item}
//                                       eventId={eventId!}
//                                     />
//                                   </ModalWithButton>
//                                 </div>
//                                 <div
//                                   style={{
//                                     padding: '10px 20px',
//                                     border: 'none',
//                                     borderRadius: '8px',
//                                     backgroundColor: '#fcebea',
//                                     color: '#a94442',
//                                     fontWeight: 'bold',
//                                     fontSize: '16px',
//                                     cursor: 'pointer',
//                                     transition: 'background-color 0.2s',
//                                     boxShadow:
//                                       '0 2px 4px rgba(0, 0, 0, 0.1)',
//                                   }}
//                                 >
//                                   <ModalWithButton buttonLabel="מחק מנה">
//                                     <FronRemovebutton
//                                       dish={item}
//                                       eventId={eventId!}
//                                     />
//                                   </ModalWithButton>
//                                 </div>
//                               </div>
//                             </div>

//                             {/* כפתור שיבוץ / שחרור */}
//                             <div className="flex gap-2">
//                               {!isAssigned && user && (
//                                 <button
//                                   onClick={async () => {
//                                     const action = createMenuActionObject(
//                                       'assign_dish',
//                                       item,
//                                       user.id
//                                     );
//                                     try {
//                                       await sendMenuAction(action);
//                                       sendSocketMessage.send({
//                                         type: 'dish',
//                                         action: 'assign',
//                                         payload: {
//                                           itemId: item.id,
//                                           assignedUser: {
//                                             id: user.id,
//                                             name: user.name,
//                                           },
//                                         },
//                                       });
//                                     } catch (err) {
//                                       console.error('שגיאה בשיבוץ:', err);
//                                     }
//                                   }}
//                                   className="px-4 py-1.5 text-sm rounded-md font-medium bg-green-600 hover:bg-green-700 text-white"
//                                 >
//                                   {t('MenuDisplay.assign_to_user')}
//                                 </button>
//                               )}
//                               {isAssigned && isMine && (
//                                 <button
//                                   onClick={async () => {
//                                     const action = createMenuActionObject(
//                                       'unassign_dish',
//                                       item,
//                                       null
//                                     );
//                                     try {
//                                       await sendMenuAction(action);
//                                       sendSocketMessage.send({
//                                         type: 'dish',
//                                         action: 'unassign',
//                                         payload: {
//                                           itemId: item.id,
//                                         },
//                                       });
//                                     } catch (err) {
//                                       console.error('שגיאה בשחרור:', err);
//                                     }
//                                   }}
//                                   className="px-4 py-1.5 text-sm rounded-md font-medium bg-red-500 hover:bg-red-600 text-white"
//                                 >
//                                   {t('MenuDisplay.unassign')}
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </>
//     )}
//   </main>
// );

// };

// export default MenuDisplay;
import React, { useState, useEffect } from 'react';
import {
  AssignedMenuItem,
  MenuItem,
  MenuAction,
  User,
  MenuActionType,
} from '../../../shared/src';
import { useTranslation } from 'react-i18next';
import {
  addMenuAction,
  fetchAssignedMenuItems,
  sendMenuAction,
} from '../services/menuActionService';
// import FronRemovebutton from './FrontRemoveDish';
// import FrontEditDishForm from './FrontEditDish';
import ModalWithButton from './ModalWithButton';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';
import AddCategoryButton from './AddCategoryButton';
import eventService from '../services/eventsService';
import { useSendSocketMessage } from '../components/hooks/useSendSocketMessage';
import { useSocketListener } from '../components/hooks/useSocketListener';
import { useCategoryActions } from "./CategoryAction";
import { useDishActions } from './EditAndRemoveDish';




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
  // const sendSocketMessage = useSendSocketMessage();

  useSocketListener((items) => {
    setAssignedMenuItems(items);
  });

  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
        const data = await eventService.getEventById(eventId ?? '', false);
        setCreatedBy(data.createdBy);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      }
    };
    getUser();
  }, []);

  //   const [triggerUpdate, setTriggerUpdate] = useState<number>(0);


  // useEffect(() => {
  //   const fetchData = async () => {
  //     const response = await fetchAssignedMenuItems();
  //     if (response.success) {
  //       setAssignedMenuItems(response.assignedMenuItems); // ← ✅ מתוקן
  //     } else {
  //       console.error("שגיאה בשליפת מנות: ", response);
  //     }
  //   };

  //   fetchData();
  // }, [triggerUpdate]);
  // const [triggerUpdate, setTriggerUpdate] = useState<number>(0);
  // useEffect(() => {
  //   const fetchData = async () => {
  //     if (!eventId) return;

  //     try {
  //       const response = await fetchAssignedMenuItems(eventId);
  //       if (response.success) {
  //         setAssignedMenuItems(response.assignedMenuItems);
  //       } else {
  //         console.error("ריענון נכשל:", response);
  //       }
  //     } catch (err) {
  //       console.error("שגיאת רשת בריענון:", err);
  //     }
  //   };

  //   fetchData();
  // }, [triggerUpdate]);


  const loadMenu = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAssignedMenuItems(eventId);
      setAssignedMenuItems(response.assignedMenuItems);
      setEventName(response.eventName || null);
    } catch (err: any) {
      console.error('Error loading menu:', err);
      setError(err.message || t('MenuDisplay.error_loading'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!eventId) {
      setError(t('MenuDisplay.no_event_id'));
      return;
    }
    loadMenu();
  }, [eventId]);

  const loggedInUserId = user?.id ?? '';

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
    item: MenuItem,
    assignedUserId: string | null
  ): MenuAction => ({
    id: '',
    eventId: eventId || '',
    userId: loggedInUserId,
    actionType,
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
  const meals: MenuItem[] = [
    {
      id: '',
      name: t('Menu suggestions.icecream'),
      notes: t('Menu suggestions.icenote'),
      tags: [t('tags.milk'), t('tags.kosher'), t('tags.peanuts')],
      position: 0,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.mafrum'),
      notes: t('Menu suggestions.manote'),
      tags: [t('tags.kosher'), t('tags.Gluten')],
      position: 1,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.ravyoly'),
      notes: t('Menu suggestions.ravnote'),
      tags: [t('tags.milk'), t('tags.soya'), t('tags.eggs')],
      position: 2,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.ban'),
      notes: t('Menu suggestions.bannote'),
      tags: [t('tags.kosher'), t('tags.soya')],
      position: 3,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.pizza'),
      notes: t('Menu suggestions.pizzanote'),
      tags: [t('tags.milk'), t('tags.kosher')],
      position: 4,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.nodels'),
      notes: t('Menu suggestions.nodnote'),
      tags: [t('tags.soya')],
      position: 4,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.fishandchips'),
      notes: t('Menu suggestions.fishnote'),
      tags: [t('tags.kosher')],
      position: 5,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.pancake'),
      notes: t('Menu suggestions.pancnote'),
      tags: ['tags.milk', t('tags.eggs')],
      position: 5,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.cuscus'),
      notes: t('Menu suggestions.cuscusnote'),
      tags: [t('tags.Gluten'), t('tags.vegan')],
      position: 6,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.borecas'),
      notes: t('Menu suggestions.borenote'),
      tags: [t('tags.Gluten'), t('tags.vegan'), t('tags.kosher')],
      position: 7,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '',
      name: t('Menu suggestions.chiken'),
      notes: t('Menu suggestions.pancnote'),
      tags: [t('tags.kosher')],
      position: 8,
      isCategory: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  // const handleDropOnCategory = async (
  //   e: React.DragEvent<HTMLDivElement>,
  //   categoryId: string
  // ) => {
  //   e.preventDefault();
  //   const mealName = e.dataTransfer.getData('text/plain');
  //   const meal = meals.find((m) => m.name === mealName);
  //   if (!meal || !user) return;

  //   const action: MenuAction = {
  //     id: '',
  //     eventId: eventId!,
  //     userId: user.id,
  //     actionType: type,
  //     timestamp: meal.createdAt,
  //     actionData: {
  //       itemId: '',
  //       name: meal.name,
  //       notes: meal.notes,
  //       tags: meal.tags,
  //       assignedTo: user.id,
  //       categoryId,
  //       position: meal.position,
  //       newPosition: 0,
  //       isCategory: false,
  //     },
  //   };

  //   try {
  //     await sendMenuAction(action, user.id);
  //     sendSocketMessage.send({
  //       type: 'dish',
  //       action: 'add',
  //       payload: {
  //         ...action.actionData,
  //         itemId: action.actionData.itemId ?? '',
  //         assignedUser: {
  //           id: user.id,
  //           name: user.name,
  //         },
  //       },
  //     });
  //   } catch (err) {
  //     console.error('שגיאה בהוספת מנה בגרירה:', err);
  //   }
  // };

  // const handleDropOnCategory = async (
  //   e: React.DragEvent<HTMLDivElement>,//מי נגרר אל הקטגוריה שאני נמצאת בה
  //   categoryId: string//הקטגוריה שהגעתי אליה -היעד
  // ) => {
  //   e.preventDefault();
  //   const mealName = e.dataTransfer.getData("text/plain");
  //   const meal = meals.find(m => m.name === mealName);
  //   if (!meal || !user) return;
  //   // הפעולה החדשה שאני רוצה לשלוח לפונקציית ההוספה
  //   const action: MenuAction = {
  //     id: "",
  //     eventId: eventId!,
  //     userId: user.id,
  //     actionType: type,
  //     timestamp: meal.createdAt,
  //     actionData: {
  //       itemId: '',
  //       name: meal.name,
  //       notes: meal.notes,
  //       tags: meal.tags,
  //       assignedTo: user.id,
  //       categoryId: categoryId,
  //       position: meal.position,
  //       newPosition: 0,
  //       isCategory: false
  //     }
  //   };
  //   try {
  //     await sendMenuAction(action, user.id);//שליחה לפונקציית ההוספה
  //     const newItem: AssignedMenuItem = {
  //       item: {
  //         ...meal,
  //         id: action.actionData.itemId!,
  //         categoryId
  //       },
  //       assignedUser: user
  //     };
  //     setAssignedMenuItems(prev => (prev ? [...prev, newItem] : [newItem]));
  //   } catch (err) {
  //     console.error("שגיאה בהוספת מנה בגרירה:", err);
  //   }
  //   sendSocketMessage.send({
  //     type: 'dish',
  //     action: 'add',
  //     payload: {
  //       ...action.actionData,
  //       itemId: action.actionData.itemId ?? '',
  //       assignedUser: {
  //         id: user.id,
  //         name: user.name,
  //       },
  //     },
  //   });
  // };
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
        itemId: '', // יהיה מעודכן לפי מה שהשרת מחזיר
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

      // עדכון הרשימה עם המנה החדשה
      // setAssignedMenuItems(prev => [...(prev ?? []), newItem]);

      // שליחת הודעה ל־socket
      // sendSocketMessage.send({
      //   type: 'dish',
      //   action: 'add',
      //   payload: {
      //     ...action.actionData,
      //     itemId: newItem.item.id,
      //     assignedUser: {
      //       id: user.id,
      //       name: user.name,
      //     },
      //   },
      // });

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
    }
    // await loadMenu();
    // setTriggerUpdate(prev => prev + 1);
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

  const categories = assignedMenuItems?.filter((e) => e.item.isCategory).map((e) => e.item);
  const dishes = assignedMenuItems?.filter((e) => !e.item.isCategory);

  // return (
  //   <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
  //     <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
  //       {t('MenuDisplay.title')}
  //       {eventName && (
  //         <span className="font-medium text-gray-500"> {eventName}</span>
  //       )}
  //     </h1>

  //     {/* כפתור הוספת קטגוריה */}
  //     <div
  //       className={`flex ${t('language') === 'he' ? 'justify-start' : 'justify-end'
  //         } mb-4`}
  //     >
  //       {loggedInUserId === createdBy && (
  //         <AddCategoryButton
  //           assignedMenuItemsProps={assignedMenuItems}
  //         />
  //       )}
  //     </div>

  //     {!assignedMenuItems || assignedMenuItems.length === 0 ? (
  //       <div className="p-6 text-gray-600">
  //         {t('MenuDisplay.no_items')}
  //       </div>
  //     ) : (
  //       // <>
  //       //   {/* תצוגת הקטגוריות */}
  //       //   <div className="flex flex-wrap gap-6">
  //       //     {categories?.map((category) => {
  //       //       const categoryDishes = dishes
  //       //         ?.filter((d) => d.item.categoryId === category.id)
  //       //         .sort(
  //       //           (a, b) =>
  //       //             (a.item.position ?? 0) - (b.item.position ?? 0)
  //       //         );

  //       //       return (
  //       //         <div
  //       //           key={category.id}
  //       //           className="w-full lg:w-[calc(33%-1rem)] p-5 bg-white shadow-md rounded-2xl border border-gray-200"
  //       //           onDragOver={(e) => e.preventDefault()}
  //       //           onDrop={(e) => handleDropOnCategory(e, category.id)}
  //       //         >
  //       //           <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">
  //       //             {category.name}
  //       //           </h2>

  //       //           {categoryDishes?.length === 0 ? (
  //       //             <p className="text-sm text-gray-400 italic">
  //       //               {t('MenuDisplay.no_dishes_in_category')}
  //       //             </p>
  //       //           ) : (
  //       //             <div className="space-y-3">
  //       //               {categoryDishes?.map(({ item, assignedUser }) => {
  //       //                 const isAssigned = !!assignedUser;
  //       //                 const isMine = assignedUser?.id === loggedInUserId;
  //       //                 return (
  //       //                   <div
  //       //                     key={item.id}
  //       //                     className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition"
  //       //                   >
  //       //                     <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
  //       //                       <div className="flex-1">
  //       //                         <span className="text-base font-medium text-gray-800">
  //       //                           {item.name}
  //       //                         </span>
  //       //                         {item.notes && (
  //       //                           <p className="text-sm text-gray-500 mt-1">
  //       //                             {item.notes}
  //       //                           </p>
  //       //                         )}
  //       //                         {item.tags.length > 0 && (
  //       //                           <div className="mt-1 flex flex-wrap gap-1">
  //       //                             {item.tags.map((tag, idx) => (
  //       //                               <span
  //       //                                 key={idx}
  //       //                                 className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
  //       //                               >
  //       //                                 {tag}
  //       //                               </span>
  //       //                             ))}
  //       //                           </div>
  //       //                         )}
  //       //                         <span className="text-sm text-gray-500 block mt-2">
  //       //                           {isMine && user?.name
  //       //                             ? user.name
  //       //                             : assignedUser?.name ||
  //       //                               t('MenuDisplay.not_assigned')}
  //       //                         </span>

  //       //                         <div style={{ textAlign: 'center', marginRight: '20px' }}>
  //       //                           <div style={{
  //       //                             padding: '10px 20px',
  //       //                             border: 'none',
  //       //                             borderRadius: '8px',
  //       //                             backgroundColor: '#eaf3ff',
  //       //                             color: '#0056b3',
  //       //                             fontWeight: 'bold',
  //       //                             fontSize: '16px',
  //       //                             cursor: 'pointer',
  //       //                             transition: 'background-color 0.2s',
  //       //                             boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  //       //                           }}>
  //       //                             <ModalWithButton buttonLabel="עדכן מנה">
  //       //                               <FrontEditDishForm dish={item} eventId={eventId!} />
  //       //                             </ModalWithButton>
  //       //                           </div>

  //       //                           <div style={{
  //       //                             padding: '10px 20px',
  //       //                             border: 'none',
  //       //                             borderRadius: '8px',
  //       //                             backgroundColor: '#fcebea',
  //       //                             color: '#a94442',
  //       //                             fontWeight: 'bold',
  //       //                             fontSize: '16px',
  //       //                             cursor: 'pointer',
  //       //                             transition: 'background-color 0.2s',
  //       //                             boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  //       //                           }}>
  //       //                             <ModalWithButton buttonLabel="מחק מנה">
  //       //                               <FronRemovebutton dish={item} eventId={eventId!} />
  //       //                             </ModalWithButton>
  //       //                           </div>
  //       //                         </div>
  //       //                       </div>

  //       //                       <div className="flex gap-2">
  //       //                         {!isAssigned && user && (
  //       //                           <button
  //       //                             onClick={async () => {
  //       //                               const action = createMenuActionObject(
  //       //                                 'assign_dish',
  //       //                                 item,
  //       //                                 user.id
  //       //                               );
  //       //                               try {
  //       //                                 await sendMenuAction(action);
  //       //                                 sendSocketMessage.send({
  //       //                                   type: 'dish',
  //       //                                   action: 'assign',
  //       //                                   payload: {
  //       //                                     itemId: item.id,
  //       //                                     assignedUser: {
  //       //                                       id: user.id,
  //       //                                       name: user.name,
  //       //                                     },
  //       //                                   },
  //       //                                 });
  //       //                               } catch (err) {
  //       //                                 console.error('שגיאה בשיבוץ:', err);
  //       //                               }
  //       //                             }}
  //       //                             className="px-4 py-1.5 text-sm rounded-md font-medium bg-green-600 hover:bg-green-700 text-white"
  //       //                           >
  //       //                             {t('MenuDisplay.assign_to_user')}
  //       //                           </button>
  //       //                         )}
  //       //                         {isAssigned && isMine && (
  //       //                           <button
  //       //                             onClick={async () => {
  //       //                               const action = createMenuActionObject(
  //       //                                 'unassign_dish',
  //       //                                 item,
  //       //                                 null
  //       //                               );
  //       //                               try {
  //       //                                 await sendMenuAction(action);
  //       //                                 sendSocketMessage.send({
  //       //                                   type: 'dish',
  //       //                                   action: 'unassign',
  //       //                                   payload: {
  //       //                                     itemId: item.id,
  //       //                                   },
  //       //                                 });
  //       //                               } catch (err) {
  //       //                                 console.error('שגיאה בשחרור:', err);
  //       //                               }
  //       //                             }}
  //       //                             className="px-4 py-1.5 text-sm rounded-md font-medium bg-red-500 hover:bg-red-600 text-white"
  //       //                           >
  //       //                             {t('MenuDisplay.unassign')}
  //       //                           </button>
  //       //                         )}
  //       //                       </div>
  //       //                     </div>
  //       //                   </div>
  //       //                 );
  //       //               })}
  //       //             </div>
  //       //           )}
  //       //         </div>
  //       //       );
  //       //     })}
  //       //   </div>
  //       // </>



  //       <div className="flex flex-wrap gap-6">
  //         <div className="w-full lg:w-[20%] p-5 bg-white shadow-md rounded-2xl border border-gray-200 max-h-100 overflow-y-auto"
  //           style={{ height: '100vh', position: 'sticky', top: 0 }}//הפרונט של כל המנות של הבחירה
  //         >
  //           <label
  //             className="block font-bold text-lg text-green-600 mb-4 bg-white sticky top-0 z-10 px-4 py-2 border-2 border-green-400 rounded-md shadow-sm"
  //           >
  //             {t('Menu suggestions.title')}
  //           </label>
  //           <ul
  //             className="flex flex-col gap-3"
  //             style={{ maxHeight: 'calc(100vh - 60px)' }}
  //           >
  //             {meals.map((meal) => (
  //               <li
  //                 key={meal.name}
  //                 draggable
  //                 onDragStart={(e) => {
  //                   e.dataTransfer.setData("text/plain", meal.name);
  //                 }}
  //                 onMouseEnter={() => handleHover(meal.name)}
  //                 onMouseLeave={handleLeave}
  //                 className="relative bg-slate-100 px-4 py-2 rounded-lg border text-blue-600 font-medium text-sm shadow-sm cursor-grab"
  //               >
  //                 {meal.name}
  //                 {hoveredMeal?.name === meal.name && (
  //                   <div className="absolute top-full left-0 mt-2 bg-white border p-2 rounded-md text-xs text-gray-800 shadow-lg min-w-[150px] z-50">
  //                     <strong>Tags:</strong> {hoveredMeal.tags.join(", ")}<br />
  //                     <strong>Note:</strong> {hoveredMeal.note}
  //                   </div>
  //                 )}
  //               </li>
  //             ))}
  //           </ul>
  //         </div>
  //         <div className="flex-1 flex flex-wrap gap-6">
  //           {categories?.map(category => {
  //             const categoryDishes = dishes
  //               ?.filter(d => d.item.categoryId === category.id)
  //               .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));
  //             return (
  //               <div key={category.id}
  //                 className="lg:w-[calc(50%-1rem)] p-5 bg-white shadow-md rounded-2xl border border-gray-200"
  //                 onDragOver={(e) => e.preventDefault()}
  //                 onDrop={(e) => handleDropOnCategory(e, category.id)}>
  //                 {/* <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">{category.name}</h2> */}
  //                 {/* {loggedInUserId === createdBy && (
  //                   <div className="flex gap-2 mt-2">
  //                     <button
  //                       onClick={() => handleEdit(category.id, category.name)}
  //                       className="text-sm px-3 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
  //                     >
  //                       {t('button.edit')}
  //                     </button>
  //                     <button
  //                       onClick={() => handleDelete(category.id)}
  //                       className="text-sm px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 transition"
  //                     >
  //                       {t('button.delete')}
  //                     </button>
  //                   </div>
  //                 )} */}
  //                 <div className="flex flex-col items-center mb-5 border-b pb-4 space-y-3">
  //                   <h2 className="text-2xl font-bold text-gray-700">{category.name}</h2>
  //                   {loggedInUserId === createdBy && (
  //                     <div className="flex gap-4">
  //                       <button
  //                         onClick={() => handleEdit(category.id, category.name)}
  //                         className="px-5 py-2 rounded-lg bg-blue-100 text-blue-700 font-semibold text-base hover:bg-blue-200 transition shadow"
  //                       >
  //                         {t('category.edit')}
  //                       </button>
  //                       <button
  //                         onClick={() => handleDelete(category.id, category.name)}
  //                         className="px-5 py-2 rounded-lg bg-red-100 text-red-700 font-semibold text-base hover:bg-red-200 transition shadow"
  //                       >
  //                         {t('category.delete')}
  //                       </button>
  //                     </div>
  //                   )}
  //                 </div>
  //                 {loggedInUserId === createdBy && (
  //                   <>
  //                     <AddDishButton
  //                       assignedMenuItemsProps={assignedMenuItems}
  //                       categoryId={category.id}
  //                     />
  //                   </>
  //                 )}

  //                 {categoryDishes?.length === 0 ? (
  //                   <p className="text-sm text-gray-400 italic">{t('MenuDisplay.no_dishes_in_category')}</p>
  //                 ) : (
  //                   <div className="space-y-3">
  //                     {categoryDishes?.map(({ item, assignedUser }) => {
  //                       const isAssigned = !!assignedUser;
  //                       const isMine = assignedUser?.id === loggedInUserId;

  //                       return (
  //                         <div
  //                           key={item.id} // 🔧 ודא שימוש במזהה אמיתי
  //                           className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition"
  //                         >

  //                           {/* {categoryDishes?.map(({ item, assignedUser }) => {
  //                       const isAssigned = !!assignedUser;
  //                       const isMine = assignedUser?.id === loggedInUserId;
  //                       return (
  //                         <div key={item.id} className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition"> */}
  //                           <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
  //                             <div className="flex-1">
  //                               <span className="text-base font-medium text-gray-800">{item.name}</span>
  //                               {item.notes && <p className="text-sm text-gray-500 mt-1">{item.notes}</p>}
  //                               {item.tags.length > 0 && (
  //                                 <div className="mt-1 flex flex-wrap gap-1">
  //                                   {item.tags.map((tag, idx) => (
  //                                     <span key={idx} className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
  //                                   ))}
  //                                 </div>
  //                               )}
  //                               <span className="text-sm text-gray-500 block mt-2">
  //                                 {assignedUser?.name || t('MenuDisplay.not_assigned')}
  //                               </span>
  //                               {/* {loggedInUserId === createdBy &&
  //                                 <div style={{ textAlign: 'center', marginRight: '20px' }}>
  //                                   <div style={{
  //                                     padding: '10px 20px',
  //                                     border: 'none',
  //                                     borderRadius: '8px',
  //                                     backgroundColor: '#EAF3FF',
  //                                     color: '#0056B3',
  //                                     fontWeight: 'bold',
  //                                     fontSize: '16px',
  //                                     cursor: 'pointer',
  //                                     transition: 'background-color 0.2s',
  //                                     boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  //                                   }}>
  //                                     <ModalWithButton buttonLabel="עדכן מנה">
  //                                       <FrontEditDishForm
  //                                         dish={item}
  //                                         eventId={eventId!}
  //                                       />
  //                                     </ModalWithButton>
  //                                   </div>
  //                                   <div style={{
  //                                     padding: '10px 20px',
  //                                     border: 'none',
  //                                     borderRadius: '8px',
  //                                     backgroundColor: '#FCEBEA',
  //                                     color: '#A94442',
  //                                     fontWeight: 'bold',
  //                                     fontSize: '16px',
  //                                     cursor: 'pointer',
  //                                     transition: 'background-color 0.2s',
  //                                     boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  //                                   }}>
  //                                     <ModalWithButton buttonLabel="מחק מנה">
  //                                       <FronRemovebutton
  //                                         dish={item}
  //                                         eventId={eventId!}
  //                                       />
  //                                     </ModalWithButton>
  //                                   </div>
  //                                 </div>
  //                               } */}
  //                               {/* {loggedInUserId === createdBy &&
  //                                 <div
  //                                   style={{
  //                                     textAlign: 'center',
  //                                     marginRight: '20px',
  //                                   }}
  //                                 >
  //                                   <div
  //                                     style={{
  //                                       padding: '10px 20px',
  //                                       border: 'none',
  //                                       borderRadius: '8px',
  //                                       backgroundColor: '#EAF3FF',
  //                                       color: '#0056B3',
  //                                       fontWeight: 'bold',
  //                                       fontSize: '16px',
  //                                       cursor: 'pointer',
  //                                       transition: 'background-color 0.2s',
  //                                       boxShadow:
  //                                         '0 2px 4px rgba(0, 0, 0, 0.1)',
  //                                     }}
  //                                   >
  //                                     <button onClick={() => handleEditDish(item, loggedInUserId, eventId!, t)}>
  //                                       {t('MenuDisplay.editdish')}
  //                                     </button>
  //                                   </div>
  //                                   <div
  //                                     style={{
  //                                       padding: '10px 20px',
  //                                       border: 'none',
  //                                       borderRadius: '8px',
  //                                       backgroundColor: '#FCEBEA',
  //                                       color: '#A94442',
  //                                       fontWeight: 'bold',
  //                                       fontSize: '16px',
  //                                       cursor: 'pointer',
  //                                       transition: 'background-color 0.2s',
  //                                       boxShadow:
  //                                         '0 2px 4px rgba(0, 0, 0, 0.1)',
  //                                     }}
  //                                   >
  //                                     <button onClick={() => handleDeleteDish(item, loggedInUserId, eventId!, t)}>
  //                                       {t('MenuDisplay.removedish')}                                        </button>
  //                                   </div>
  //                                 </div>
  //                               } */}





  //                               {loggedInUserId === createdBy &&
  //                                   <div
  //                                     style={{
  //                                       textAlign: 'center',
  //                                       marginRight: '20px',
  //                                     }}
  //                                   >
  //                                     <div
  //                                       style={{
  //                                         padding: '10px 20px',
  //                                         border: 'none',
  //                                         borderRadius: '8px',
  //                                         backgroundColor: '#EAF3FF',
  //                                         color: '#0056B3',
  //                                         fontWeight: 'bold',
  //                                         fontSize: '16px',
  //                                         cursor: 'pointer',
  //                                         transition: 'background-color 0.2s',
  //                                         boxShadow:
  //                                           '0 2px 4px rgba(0, 0, 0, 0.1)',
  //                                       }}
  //                                     >
  //                                       <button onClick={() => handleEditDish(item)}>
  //                                       {t('MenuDisplay.editdish')}
  //                                       </button>
  //                                     </div>
  //                                     <div
  //                                       style={{
  //                                         padding: '10px 20px',
  //                                         border: 'none',
  //                                         borderRadius: '8px',
  //                                         backgroundColor: '#FCEBEA',
  //                                         color: '#A94442',
  //                                         fontWeight: 'bold',
  //                                         fontSize: '16px',
  //                                         cursor: 'pointer',
  //                                         transition: 'background-color 0.2s',
  //                                         boxShadow:
  //                                           '0 2px 4px rgba(0, 0, 0, 0.1)',
  //                                       }}
  //                                     >
  //                                       <button onClick={() => handleDeleteDish(item)}>
  //                                         {t('MenuDisplay.removedish')}
  //                                       </button>
  //                                     </div>
  //                                   </div>
  //                                 }
  //                             </div>
  //                             <div className="flex gap-2">
  //                               {!isAssigned && user && (
  //                                 <button
  //                                   onClick={async () => {
  //                                     const action = createMenuActionObject('assign_dish', item, user.id);
  //                                     console.log("Sending menu action:", action);
  //                                     try {
  //                                       await sendMenuAction(action);
  //                                       setAssignedMenuItems(prev =>
  //                                         prev ? prev.map(i =>
  //                                           i.item.id === item.id
  //                                             ? { ...i, assignedUser: user }
  //                                             : i
  //                                         ) : prev
  //                                       );
  //                                     } catch (err) {
  //                                       console.error('שגיאה בשיבוץ:', err);
  //                                     }
  //                                   }}
  //                                   className="px-4 py-1.5 text-sm rounded-md font-medium bg-green-600 hover:bg-green-700 text-white"
  //                                 >
  //                                   {t('MenuDisplay.assign_to_user')}
  //                                 </button>
  //                               )}
  //                               {isAssigned && isMine && (
  //                                 <button
  //                                   onClick={async () => {
  //                                     const action = createMenuActionObject('unassign_dish', item, null);
  //                                     try {
  //                                       await sendMenuAction(action);
  //                                       setAssignedMenuItems(prev =>
  //                                         prev ? prev.map(i =>
  //                                           i.item.id === item.id
  //                                             ? { ...i, assignedUser: undefined }
  //                                             : i
  //                                         ) : prev
  //                                       );
  //                                     } catch (err) {
  //                                       console.error('שגיאה בשחרור:', err);
  //                                     }
  //                                   }}
  //                                   className="px-4 py-1.5 text-sm rounded-md font-medium bg-red-500 hover:bg-red-600 text-white"
  //                                 >
  //                                   {t('MenuDisplay.unassign')}
  //                                 </button>
  //                               )}
  //                             </div>
  //                           </div>
  //                         </div>
  //                       );
  //                     })}
  //                   </div>
  //                 )}
  //               </div>
  //             );
  //           })}
  //         </div>
  //       </div>
  //     )}
  //   </main>
  // );
  

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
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
    </main>
  );
};

export default MenuDisplay;

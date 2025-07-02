// import React, { useState, useEffect } from 'react';
// import { AssignedMenuItem, MenuItem, MenuAction } from '../../../shared/src';
// import { useTranslation } from 'react-i18next';
// import { fetchAssignedMenuItems, sendMenuAction } from '../services/menuActionService';

// const MenuDisplay: React.FC = () => {
//   const { t }: any = useTranslation();
//   const eventId = '646c8230-c716-4839-90ac-470721574d3a';

//   const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
//   const [eventName, setEventName] = useState<string | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   const loggedInUserId = '123e4567-e89b-12d3-a456-426614174000';

//   // פונקציה לטעינת התפריט מהרשת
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
//   }, [eventId, t]);

//   // פונקציה ליצירת אובייקט MenuAction לשליחה לשרת
//   function createMenuActionObject(
//     actionType: 'assign_dish' | 'unassign_dish',
//     item: MenuItem,
//     assignedUserId: string | null,
//     currentUserId: string,
//     eventId: string
//   ): MenuAction {
//     return {
      
//       // יווצר בשרת
//       eventId,
//       userId: currentUserId,
//       actionType,
//       timestamp: new Date(),
//       actionData: {
//         itemId: item.id,
//         name: item.name,
//         notes: item.notes,
//         tags: item.tags,
//         assignedTo: assignedUserId||'',
//         categoryId: item.categoryId,
//         position: item.position,
//         newPosition: 0,
//         isCategory: item.isCategory,
//       },
//     };
//   }

//   if (loading) {
//     return <div className="p-6 text-gray-600">{t('MenuDisplay.loading')}</div>;
//   }

//   if (error) {
//     return <div className="p-6 text-red-600">{error}</div>;
//   }

//   if (!assignedMenuItems || assignedMenuItems.length === 0) {
//     return <div className="p-6 text-gray-600">{t('MenuDisplay.no_items')}</div>;
//   }

//   const categories = assignedMenuItems.filter(entry => entry.item.isCategory).map(entry => entry.item);
//   const dishes = assignedMenuItems.filter(entry => !entry.item.isCategory);

//   return (
//     <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
//       <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
//         {t('MenuDisplay.title')}
//         {eventName && <span className="font-medium text-gray-500"> {eventName}</span>}
//       </h1>

//       <div className="flex flex-wrap gap-6">
//         {categories.map((category) => {
//           const categoryDishes = dishes
//             .filter((dish) => dish.item.categoryId === category.id)
//             .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

//           return (
//             <div
//               key={category.id}
//               className="w-full lg:w-[calc(33%-1rem)] rounded-2xl p-5 shadow-md border border-gray-200 bg-white transition hover:shadow-lg"
//             >
//               <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">
//                 {category.name}
//               </h2>

//               {categoryDishes.length === 0 ? (
//                 <p className="text-sm text-gray-400 italic">
//                   {t('MenuDisplay.no_dishes_in_category')}
//                 </p>
//               ) : (
//                 <div className="space-y-3">
//                   {categoryDishes.map(({ item, assignedUser }) => {
//                     const isAssigned = !!assignedUser;
//                     const isMine = assignedUser?.id === loggedInUserId;

//                     return (
//                       <div
//                         key={item.id}
//                         className="flex justify-between items-center px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition"
//                       >
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
//                           <div className="flex-1">
//                             <span className="text-base font-medium text-gray-800">
//                               {item.name}
//                             </span>

//                             {item.notes && (
//                               <p className="text-sm text-gray-500 mt-1">{item.notes}</p>
//                             )}

//                             {item.tags.length > 0 && (
//                               <div className="mt-1 flex flex-wrap gap-1">
//                                 {item.tags.map((tag, idx) => (
//                                   <span
//                                     key={idx}
//                                     className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
//                                   >
//                                     {tag}
//                                   </span>
//                                 ))}
//                               </div>
//                             )}

//                             <span className="text-sm text-gray-500 block mt-2">
//                               {assignedUser?.name || t('MenuDisplay.not_assigned')}
//                             </span>
//                           </div>

//                           <div className="flex gap-2">
//                             {!isAssigned && (
//                               <button
//                                 onClick={async () => {
//                                   const menuAction = createMenuActionObject(
//                                     'assign_dish',
//                                     item,
//                                     loggedInUserId,
//                                     loggedInUserId,
//                                     eventId!
//                                   );
//                                   try {
//                                     await sendMenuAction(menuAction);
//                                     await loadMenu(); // רענון התפריט לאחר שיבוץ
//                                   } catch (err) {
//                                     console.error('שגיאה בשיבוץ:', err);
//                                   }
//                                 }}
//                                 className="px-4 py-1.5 text-sm rounded-md transition font-medium bg-green-600 hover:bg-green-700 text-white"
//                               >
//                                 {t('MenuDisplay.assign_to_user')}
//                               </button>
//                             )}

//                             {isAssigned && isMine && (
//                               <button
//                                 onClick={async () => {
//                                   const menuAction = createMenuActionObject(
//                                     'unassign_dish',
//                                     item,
//                                     null,
//                                     loggedInUserId,
//                                     eventId!
//                                   );
//                                   try {
//                                     await sendMenuAction(menuAction);
//                                     await loadMenu(); // רענון התפריט לאחר שחרור
//                                   } catch (err) {
//                                     console.error('שגיאה בשחרור:', err);
//                                   }
//                                 }}
//                                 className="px-4 py-1.5 text-sm rounded-md transition font-medium bg-red-500 hover:bg-red-600 text-white"
//                               >
//                                 {t('MenuDisplay.unassign')}
//                               </button>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </main>
//   );
// };

// export default MenuDisplay;

import React, { useState, useEffect } from 'react';
import { AssignedMenuItem, MenuItem, MenuAction } from '../../../shared/src';
import { useTranslation } from 'react-i18next';
import { fetchAssignedMenuItems, sendMenuAction } from '../services/menuActionService';

const MenuDisplay: React.FC = () => {
  const { t }: any = useTranslation();
  const eventId = '646c8230-c716-4839-90ac-470721574d3a';
const loggedInUserId = 'f2d6485e-97ef-425b-8fd8-6b62dbe6c9e4';


  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
  const [eventName, setEventName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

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
  }, [eventId, t]);

  function createMenuActionObject(
    actionType: 'assign_dish' | 'unassign_dish',
    item: MenuItem,
    assignedUserId: string | null
  ): MenuAction {
    return {
      eventId,
      userId: loggedInUserId,
      actionType,
      timestamp: new Date(),
      actionData: {
        itemId: item.id,
        name: item.name,
        notes: item.notes,
        tags: item.tags,
        assignedTo: actionType === 'assign_dish' ? loggedInUserId : undefined,
        categoryId: item.categoryId,
        position: item.position,
        newPosition: 0,
        isCategory: item.isCategory,
      },
    };
  }

  if (loading) return <div className="p-6 text-gray-600">{t('MenuDisplay.loading')}</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!assignedMenuItems || assignedMenuItems.length === 0)
    return <div className="p-6 text-gray-600">{t('MenuDisplay.no_items')}</div>;

  const categories = assignedMenuItems.filter(e => e.item.isCategory).map(e => e.item);
  const dishes = assignedMenuItems.filter(e => !e.item.isCategory);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
        {t('MenuDisplay.title')}
        {eventName && <span className="font-medium text-gray-500"> {eventName}</span>}
      </h1>

      <div className="flex flex-wrap gap-6">
        {categories.map(category => {
          const categoryDishes = dishes
            .filter(d => d.item.categoryId === category.id)
            .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

          return (
            <div key={category.id} className="w-full lg:w-[calc(33%-1rem)] p-5 bg-white shadow-md rounded-2xl border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">{category.name}</h2>

              {categoryDishes.length === 0 ? (
                <p className="text-sm text-gray-400 italic">{t('MenuDisplay.no_dishes_in_category')}</p>
              ) : (
                <div className="space-y-3">
                  {categoryDishes.map(({ item, assignedUser }) => {
                    const isAssigned = !!assignedUser;
                    const isMine = assignedUser?.id === loggedInUserId;

                    return (
                      <div key={item.id} className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
                          <div className="flex-1">
                            <span className="text-base font-medium text-gray-800">{item.name}</span>
                            {item.notes && <p className="text-sm text-gray-500 mt-1">{item.notes}</p>}
                            {item.tags.length > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.tags.map((tag, idx) => (
                                  <span key={idx} className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
                                ))}
                              </div>
                            )}
                            <span className="text-sm text-gray-500 block mt-2">
                              {assignedUser?.name || t('MenuDisplay.not_assigned')}
                            </span>
                          </div>

                          <div className="flex gap-2">
                            {!isAssigned && (
                              <button
                                onClick={async () => {
                                  console.log('Assigning dish:', item);

                       
                                  const action = createMenuActionObject('assign_dish', item, loggedInUserId);
                                  try {
                                    await sendMenuAction(action);
                                    await loadMenu();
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
                                  const action = createMenuActionObject('unassign_dish', item, null);
                                  console.log('Unassigning dish:', action);
                                  try {
                                    await sendMenuAction(action);
                                    
                                    await loadMenu();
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
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default MenuDisplay;

// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { MenuItem, User } from '../../../shared/src/types';

// interface AssignedMenuItem {
//   assignedUser?: User;
//   item: MenuItem;
// }

// const MenuDisplay: React.FC = () => {
// const rawEventId = useParams<{ eventId: string }>().eventId;
// const eventId = rawEventId || 'ada23761-766e-4103-8bbf-928f4f1c5861';

  
//   const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);

//   useEffect(() => {
//     const getMenu = () => {
//       fetch(`/api/menu-actions/event/${eventId}`)
//         .then((res) => res.json())
//         .then((json) => {
//           console.log('Menu response:', json);
//           setAssignedMenuItems(json.data); // חשוב מאוד לוודא שה-API מחזיר data
//         })
//         .catch((err) => {
//           console.error('Error loading menu', err);
//           setAssignedMenuItems([]); // אפילו במקרה של שגיאה נאתחל למערך ריק
//         });
//     };

//     getMenu();
//   }, [eventId]);

//   if (!Array.isArray(assignedMenuItems)) {
//     return <div className="p-6 text-gray-600">Loading menu...</div>;
//   }

//   const categories = assignedMenuItems
//     .filter((entry) => entry.item.isCategory)
//     .map((entry) => entry.item);

//   const dishes = assignedMenuItems
//     .filter((entry) => !entry.item.isCategory);

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       <h1 className="text-3xl font-bold mb-8 border-b pb-4">
//         Menu for Event <span className="text-indigo-600">{eventId}</span>
//       </h1>

//       {categories.map((category) => (
//         <section key={category.id} className="mb-10">
//           <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
//             {category.name}
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {dishes
//               .filter((dish) => dish.item.categoryId === category.id)
//               .sort((a, b) => a.item.position - b.item.position)
//               .map((dish) => {
//                 const { item, assignedUser } = dish;
//                 const isAssigned = !!assignedUser;

//                 return (
//                   <div
//                     key={item.id}
//                     className={`rounded-xl p-5 border shadow-sm transition ${
//                       isAssigned
//                         ? 'bg-indigo-50 border-indigo-300'
//                         : 'bg-gray-50 border-gray-200'
//                     }`}
//                   >
//                     <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>

//                     <p className="text-sm text-gray-600 mb-1">
//                       Tags: {item.tags.length ? item.tags.join(', ') : 'None'}
//                     </p>

//                     <p className="text-sm text-gray-600 mb-1">
//                       Assigned to:{" "}
//                       <span className="font-medium text-gray-900">
//                         {assignedUser?.name || 'Not Assigned'}
//                       </span>
//                     </p>

//                     {item.notes && (
//                       <p className="text-sm text-gray-500 mb-2 italic">Notes: {item.notes}</p>
//                     )}

//                     <div className="mt-3">
//                       {isAssigned ? (
//                         <button
//                           onClick={() => console.log('Unassign', item.id)}
//                           className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
//                         >
//                           Unassign
//                         </button>
//                       ) : (
//                         <button
//                           onClick={() => console.log('Assign', item.id)}
//                           className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded text-sm"
//                         >
//                           Assign to user
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//           </div>
//         </section>
//       ))}
//     </main>
//   );
// };

// export default MenuDisplay;
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MenuItem, User } from '../../../shared/src/types';

interface AssignedMenuItem {
  assignedUser?: User;
  item: MenuItem;
}

const MenuDisplay: React.FC = () => {
  const rawEventId = useParams<{ eventId: string }>().eventId;
  const eventId = rawEventId || '646c8230-c716-4839-90ac-470721574d3a';

  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);

  useEffect(() => {
    const getMenu = async () => {
      try {
        const res = await fetch(`/api/menu-actions/event/${eventId}`);
        const json = await res.json();

        console.log('📦 Response from server:', json);

        if (Array.isArray(json.assignedMenuItems)) {
          setAssignedMenuItems(json.assignedMenuItems);
        } else {
          console.warn('⚠️ Missing assignedMenuItems in response');
          setAssignedMenuItems([]);
        }
      } catch (err) {
        console.error('❌ Error loading menu:', err);
        setAssignedMenuItems([]);
      }
    };

    getMenu();
  }, [eventId]);

  if (!Array.isArray(assignedMenuItems)) {
    return <div className="p-6 text-gray-600">Loading menu...</div>;
  }

  const categories = assignedMenuItems
    .filter((entry) => entry.item.isCategory)
    .map((entry) => entry.item);

  const dishes = assignedMenuItems.filter((entry) => !entry.item.isCategory);

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 bg-white text-gray-900">
      <h1 className="text-3xl font-bold mb-8 border-b border-gray-300 pb-4">
        Menu for Event <span className="text-green-700">{eventId}</span>
      </h1>

      {categories.length === 0 && (
        <p className="text-gray-500 italic">אין קטגוריות או מנות להצגה.</p>
      )}

      {categories.map((category) => (
        <section key={category.id} className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
            {category.name}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes
              .filter((dish) => dish.item.categoryId === category.id)
              .sort((a, b) => a.item.position - b.item.position)
              .map((dish) => {
                const { item, assignedUser } = dish;
                const isAssigned = !!assignedUser;

                return (
                  <div
                    key={item.id}
                    className={`rounded-lg p-5 border shadow-sm transition ${
                      isAssigned
                        ? 'bg-gray-100 border-green-300'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>

                    <p className="text-sm text-gray-700 mb-1">
                      Tags: {item.tags.length ? item.tags.join(', ') : 'None'}
                    </p>

                    <p className="text-sm text-gray-700 mb-1">
                      Assigned to:{' '}
                      <span className="font-medium text-gray-900">
                        {assignedUser?.name || 'Not Assigned'}
                      </span>
                    </p>

                    {item.notes && (
                      <p className="text-sm text-gray-500 mb-2 italic">Notes: {item.notes}</p>
                    )}

                    <div className="mt-3">
                      {isAssigned ? (
                        <button
                          onClick={() => console.log('Unassign', item.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
                        >
                          Unassign
                        </button>
                      ) : (
                        <button
                          onClick={() => console.log('Assign', item.id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded text-sm"
                        >
                          Assign to user
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
};

export default MenuDisplay;

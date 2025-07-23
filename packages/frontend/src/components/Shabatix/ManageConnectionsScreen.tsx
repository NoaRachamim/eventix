// import React, { useEffect, useState } from 'react';
// import { getMyConnections } from '../../services/connectionsService';
// import { ConnectionData } from '@eventix/shared';
// import { useNavigate } from 'react-router-dom';

const ManageConnectionsScreen = () => {
//   const [connections, setConnections] = useState<ConnectionData[]>([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchConnections = async () => {
//       try {
//         const data = await getMyConnections();
//         setConnections(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error('שגיאה בשליפת קשרים', error);
//         setConnections([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchConnections();
//   }, []);

//   if (loading) return <p className="p-4 text-center">טוען חיבורים...</p>;

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <header className="bg-white px-5 py-4 border-b sticky top-0 z-10">
//         <h1 className="text-xl font-semibold text-center text-gray-800">החיבורים שלי</h1>
//       </header>

//       <div className="p-4 space-y-4">
//         {connections.length === 0 && (
//           <div className="text-center text-gray-600 py-10">לא נמצאו חיבורים.</div>
//         )}

//         {connections.map((conn, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-xl shadow-sm overflow-hidden flex items-center justify-between px-4 py-3"
//           >
//             <div>
//               <div className="text-sm font-medium text-gray-800">{conn.receiverName}</div>
//               <div className="text-xs text-gray-500">{conn.receiverEmail}</div>
//               <div className="text-xs text-gray-400 mt-1">
//                 סטטוס: <span className="font-semibold">{conn.status}</span>
//               </div>
//             </div>

//             <button
//               className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold"
//               onClick={() => handleRemove(conn.receiverId, conn.receiverName)}
//             >
//               הסר
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const handleRemove = (otherUserId: string, name: string) => {
//   if (window.confirm(`למחוק את הקשר עם ${name}?`)) {
//     alert(`(כאן תבוא קריאה לשרת למחיקה של ${otherUserId})`);
//     // קריאה אמיתית תגיע בהמשך
//   }
};

export default ManageConnectionsScreen;

// import React, { useState } from 'react';

// const ShareRemindersScreen = () => {
//   const [screenIndex, setScreenIndex] = useState(0);
//   const [mealTrainName, setMealTrainName] = useState('');
//   const [familyAddress, setFamilyAddress] = useState('');
//   const [deliveryTime, setDeliveryTime] = useState<'morning' | 'afternoon' | 'evening'>('afternoon');
//   const [adultsCount, setAdultsCount] = useState(2);
//   const [kidsCount, setKidsCount] = useState(2);
//   const [selectedDates, setSelectedDates] = useState<string[]>([]);
//   const [dietary, setDietary] = useState('');
//   const [favorites, setFavorites] = useState('');
//   const [extraNotes, setExtraNotes] = useState('');

//   const toggleDate = (date: string) => {
//     setSelectedDates(prev =>
//       prev.includes(date) ? prev.filter(d => d !== date) : [...prev, date]
//     );
//   };

//   const screens = [
//     // Screen 0: Basic Info
//     <div key="screen0" className="p-4 space-y-4">
//       <h2 className="text-xl font-bold text-center">פרטים בסיסיים</h2>
//       <input
//         className="form-input w-full border rounded px-3 py-2"
//         placeholder="משפחת כהן"
//         value={mealTrainName}
//         onChange={e => setMealTrainName(e.target.value)}
//       />
//       <input
//         className="form-input w-full border rounded px-3 py-2"
//         placeholder="רחוב בן יהודה 15, תל אביב"
//         value={familyAddress}
//         onChange={e => setFamilyAddress(e.target.value)}
//       />
//     </div>,

//     // Screen 1: Logistics
//     <div key="screen1" className="p-4 space-y-4">
//       <h2 className="text-xl font-bold text-center">לוגיסטיקה</h2>
//       <div className="space-y-2">
//         <label className="block font-medium">זמן משלוח מועדף</label>
//         <div className="flex gap-2">
//           {(['morning', 'afternoon', 'evening'] as const).map(time => (
//             <button
//               key={time}
//               className={`border rounded px-4 py-2 ${deliveryTime === time ? 'bg-blue-200' : ''}`}
//               onClick={() => setDeliveryTime(time)}
//             >
//               {time === 'morning' ? 'בוקר' : time === 'afternoon' ? 'אחה"צ' : 'ערב'}
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="space-y-2">
//         <label className="block font-medium">כמה אנשים לבשל עבורם?</label>
//         <div className="flex gap-4">
//           <div className="flex items-center gap-2">
//             <span>מבוגרים:</span>
//             <button onClick={() => setAdultsCount(Math.max(1, adultsCount - 1))}>−</button>
//             <span>{adultsCount}</span>
//             <button onClick={() => setAdultsCount(adultsCount + 1)}>+</button>
//           </div>
//           <div className="flex items-center gap-2">
//             <span>ילדים:</span>
//             <button onClick={() => setKidsCount(Math.max(0, kidsCount - 1))}>−</button>
//             <span>{kidsCount}</span>
//             <button onClick={() => setKidsCount(kidsCount + 1)}>+</button>
//           </div>
//         </div>
//       </div>
//     </div>,

//     // Screen 2: Calendar
//     <div key="screen2" className="p-4">
//       <h2 className="text-xl font-bold text-center mb-4">בחר תאריכים</h2>
//       <div className="grid grid-cols-7 gap-2">
//         {[...Array(31)].map((_, i) => {
//           const day = (i + 1).toString();
//           const selected = selectedDates.includes(day);
//           return (
//             <button
//               key={day}
//               className={`aspect-square border rounded ${selected ? 'bg-blue-500 text-white' : ''}`}
//               onClick={() => toggleDate(day)}
//             >
//               {day}
//             </button>
//           );
//         })}
//       </div>
//       <div className="mt-4">
//         <strong>תאריכים נבחרים:</strong> {selectedDates.join(', ')}
//       </div>
//     </div>,

//     // Screen 3: Dietary
//     <div key="screen3" className="p-4 space-y-4">
//       <h2 className="text-xl font-bold text-center">העדפות תזונה</h2>
//       <textarea
//         className="form-textarea w-full border rounded px-3 py-2"
//         placeholder="למשל: אלרגיה לאגוזים, כשר, צמחוני..."
//         value={dietary}
//         onChange={e => setDietary(e.target.value)}
//       />
//       <textarea
//         className="form-textarea w-full border rounded px-3 py-2"
//         placeholder="מאכלים מועדפים (רשות)"
//         value={favorites}
//         onChange={e => setFavorites(e.target.value)}
//       />
//     </div>,

//     // Screen 4: Extra
//     <div key="screen4" className="p-4 space-y-4">
//       <h2 className="text-xl font-bold text-center">פרטים נוספים</h2>
//       <textarea
//         className="form-textarea w-full border rounded px-3 py-2"
//         placeholder="הערות נוספות למתנדבים..."
//         value={extraNotes}
//         onChange={e => setExtraNotes(e.target.value)}
//       />
//     </div>,

//     // Screen 5: Summary
//     <div key="screen5" className="p-4 space-y-4">
//       <h2 className="text-xl font-bold text-center">סיכום</h2>
//       <div className="bg-gray-100 rounded p-4">
//         <p><strong>רכבת:</strong> {mealTrainName}</p>
//         <p><strong>כתובת:</strong> {familyAddress}</p>
//         <p><strong>זמן משלוח:</strong> {deliveryTime}</p>
//         <p><strong>מבוגרים:</strong> {adultsCount} | <strong>ילדים:</strong> {kidsCount}</p>
//         <p><strong>תאריכים:</strong> {selectedDates.join(', ')}</p>
//         <p><strong>תזונה:</strong> {dietary}</p>
//         <p><strong>מאכלים אהובים:</strong> {favorites}</p>
//         <p><strong>הערות:</strong> {extraNotes}</p>
//       </div>
//       <button className="w-full bg-green-600 text-white p-3 rounded" onClick={() => alert('נוצר!')}>צור רכבת</button>
//     </div>
//   ];

//   return (
//     <div className="max-w-lg mx-auto">
//       {screens[screenIndex]}
//       <div className="flex justify-between mt-4">
//         <button
//           className="text-sm text-blue-700 disabled:text-gray-400"
//           disabled={screenIndex === 0}
//           onClick={() => setScreenIndex(screenIndex - 1)}
//         >⬅ חזור</button>
//         <button
//           className="text-sm text-blue-700 disabled:text-gray-400"
//           disabled={screenIndex === screens.length - 1}
//           onClick={() => setScreenIndex(screenIndex + 1)}
//         >המשך ➡</button>
//       </div>
//     </div>
//   );
// };

// export default ShareRemindersScreen;


import React, { useState } from 'react';

const ShareRemindersScreen = () => {
  const [screenIndex, setScreenIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [volunteerName, setVolunteerName] = useState('');
  const [mealDescription, setMealDescription] = useState('');
  const [reminderDays, setReminderDays] = useState(2);

  const goToNext = () => {
    if (screenIndex === 2) {
      if (!volunteerName.trim()) return alert('אנא הכניסו את השם שלכם');
      if (!mealDescription.trim()) return alert('אנא ציינו מה תביאו');
    }
    setScreenIndex(i => i + 1);
  };

  const goToPrev = () => setScreenIndex(i => i - 1);

  const selectReminder = (days: number) => setReminderDays(days);

  const screens = [
    // Screen 0 - Invitation
    <div className="p-6 text-center space-y-4">
      <div className="text-6xl">🍲</div>
      <h2 className="text-2xl font-bold">הוזמנתם לרכבת ארוחות</h2>
      <p className="text-gray-600">חבר שלכם הזמין אתכם להצטרף לרכבת ארוחות ולעזור למשפחה הזקוקה לתמיכה</p>
      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="text-lg font-semibold">משפחת כהן</h3>
        <p className="text-sm">📍 רחוב בן יהודה 15, תל אביב</p>
        <p className="text-sm">📅 18-25 בדצמבר 2024 (8 ימים)</p>
        <p className="text-sm">👥 2 מבוגרים + 2 ילדים</p>
        <p className="text-sm">🕐 משלוח מועדף: 12:00-17:00</p>
        <div className="bg-yellow-100 text-yellow-800 p-2 mt-2 rounded text-xs">
          <strong>חשוב לדעת:</strong> כשר, ללא אגוזים, הילדים לא אוהבים חריף
        </div>
      </div>
      <button className="w-full bg-blue-600 text-white p-3 rounded" onClick={goToNext}>רוצה לעזור! 💪</button>
      <button className="w-full border border-blue-600 text-blue-600 p-3 rounded mt-2" onClick={goToNext}>רק לראות את הפרטים 👀</button>
    </div>,

    // Screen 1 - Select Date
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">בחרו תאריך</h2>
      <div className="space-y-2">
        {["יום חמישי, 19 בדצמבר", "יום ראשון, 22 בדצמבר", "יום רביעי, 25 בדצמבר"].map(date => (
          <button key={date} className="w-full bg-white border p-2 rounded text-right" onClick={() => {
            setSelectedDate(date);
            goToNext();
          }}>{date}</button>
        ))}
      </div>
    </div>,

    // Screen 2 - Volunteer Form
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-center">התנדבות לארוחה</h2>
      <div className="text-center bg-blue-100 text-blue-800 p-2 rounded">📅 {selectedDate}</div>
      <input className="form-input w-full" placeholder="השם המלא שלכם" value={volunteerName} onChange={e => setVolunteerName(e.target.value)} />
      <input className="form-input w-full" placeholder="מה תביאו?" value={mealDescription} onChange={e => setMealDescription(e.target.value)} />
      <div>
        <label className="block font-semibold mb-1">מתי להזכיר לכם?</label>
        <div className="flex gap-2">
          {[1, 2, 3].map(d => (
            <div key={d} className={`flex-1 p-2 text-center border rounded cursor-pointer ${reminderDays === d ? 'bg-blue-100 border-blue-600' : ''}`} onClick={() => selectReminder(d)}>
              {d === 1 ? 'יום לפני' : d === 2 ? 'יומיים לפני' : '3 ימים לפני'}
            </div>
          ))}
        </div>
      </div>
      <button className="w-full bg-blue-600 text-white p-3 rounded" onClick={goToNext}>אשר התנדבות</button>
    </div>,

    // Screen 3 - Success
    <div className="p-6 text-center space-y-4">
      <div className="text-5xl">🎉</div>
      <h2 className="text-xl font-bold">תודה רבה על ההתנדבות!</h2>
      <p className="text-gray-600">ההתנדבות נרשמה ומשפחת כהן תקבל הודעה</p>
      <div className="bg-green-100 text-green-800 p-3 rounded text-sm text-right">
        <p><strong>תאריך:</strong> {selectedDate}</p>
        <p><strong>ארוחה:</strong> {mealDescription}</p>
        <p><strong>תזכורת:</strong> {reminderDays === 1 ? 'יום לפני' : reminderDays === 2 ? 'יומיים לפני' : '3 ימים לפני'}</p>
        <p><strong>כתובת:</strong> רחוב בן יהודה 15, תל אביב</p>
      </div>
      <button className="w-full bg-blue-600 text-white p-3 rounded">צפה ברכבת הארוחות</button>
    </div>
  ];

  return (
    <div className="max-w-md mx-auto">
      {screens[screenIndex]}
      {screenIndex > 0 && screenIndex < screens.length - 1 && (
        <div className="flex justify-between mt-4">
          <button onClick={goToPrev}>⬅ חזור</button>
        </div>
      )}
    </div>
  );
};

export default ShareRemindersScreen;

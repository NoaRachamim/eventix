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

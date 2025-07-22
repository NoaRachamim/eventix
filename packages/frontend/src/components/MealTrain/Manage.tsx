import React, { useState } from 'react';
import { FaWhatsapp, FaFacebook, FaEnvelope } from 'react-icons/fa';
import { useEffect } from 'react';
const Modal = React.memo(({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4" onClick={onClose}>
        <div
            className="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
        >
            {children}
        </div>
    </div>
));
const Manage = () => {
    const [toastMessage, setToastMessage] = useState('');
    const [showToast, setShowToast] = useState(false);
    const showSuccessToast = (message: string) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 4000);
    };
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState('יום חמישי, 19 בדצמבר');
    const [volunteerName, setVolunteerName] = useState('דוד ושרה');
    const [mealDescription, setMealDescription] = useState('');
    const [selectedReminderDays, setSelectedReminderDays] = useState(2);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [updateModalOpen, setUpdateModalOpen] = useState(false);
    const [updateMessage, setUpdateMessage] = useState('');
    const [mealTrainInfo, setMealTrainInfo] = useState({
        familyName: 'משפחת כהן',
        address: 'רחוב בן יהודה 15, תל אביב',
        dates: '18-25 בדצמבר 2024 (8 ימים)',
        people: '2 מבוגרים + 2 ילדים',
        deliveryTime: '12:00-17:00',
        dietaryRestrictions: 'כשר, ללא אגוזים, הילדים לא אוהבים חריף',
    });
    const [editFields, setEditFields] = useState({
        familyName: '',
        address: '',
        dates: '',
        people: '',
        deliveryTime: '',
        dietaryRestrictions: '',
    });
    const volunteerForDate = (dateText: string) => {
        setSelectedDate(dateText);
        setModalOpen(true);
    };
    const closeVolunteerModal = () => setModalOpen(false);
    const selectReminder = (days: number) => setSelectedReminderDays(days);
    const submitVolunteer = () => {
        if (!mealDescription.trim()) {
            showSuccessToast(':exclamation: אנא ציינו מה תביאו');
            return;
        }
        showSuccessToast(`:white_check_mark: ההתנדבות נרשמה בהצלחה!\n${volunteerName} יביא: ${mealDescription}`);
        closeVolunteerModal();
    }
    const editMealTrain = () => {
        setEditFields({ ...mealTrainInfo }); // ← Copie propre
        setEditModalOpen(true);
    };
    const closeEditMealModal = () => setEditModalOpen(false);
    const saveMealTrainEdits = () => {
        setMealTrainInfo(editFields);
        setEditModalOpen(false);
        showSuccessToast(':white_check_mark: הפרטים נשמרו בהצלחה!');
    };
    const toggleShareModal = () => setShareModalOpen(!shareModalOpen);
    const openUpdateModal = () => {
        setUpdateMessage('שלום למתנדבים, יש עדכון חשוב לגבי רכבת הארוחות...');
        setUpdateModalOpen(true);
    };
    const closeUpdateModal = () => setUpdateModalOpen(false);
    const sendUpdate = () => {
        if (!updateMessage.trim()) {
            showSuccessToast(':exclamation: אנא כתבו הודעה לפני שליחה');
            return;
        }
        showSuccessToast(`:loudspeaker: עדכון נשלח למתנדבים:\n\n${updateMessage}`);
        setUpdateModalOpen(false);
    };
    return (
        <div className="p-4 max-w-3xl mx-auto text-right" dir="rtl">
            <div className="flex items-center justify-between mb-4">
                <button className="text-lg">←</button>
                <h1 className="text-xl font-bold">{mealTrainInfo.familyName}</h1>
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">מנהל</span>
            </div>
            <div className="bg-green-50 border border-green-300 rounded-lg p-3 flex gap-2 items-center mb-6">
                <span className="text-2xl">:white_check_mark:</span>
                <p><strong>הצטרפת לרכבת הארוחות!</strong> עכשיו תוכל לראות את רכבת הארוחות הזו ברשימה שלך ולהתנדב לתאריכים פנויים.</p>
            </div>
            <div className="bg-white shadow rounded-lg p-4 mb-6 space-y-2">
                <h2 className="text-lg font-semibold">{mealTrainInfo.familyName}</h2>
                <p className="flex items-center gap-1">:round_pushpin: {mealTrainInfo.address}</p>
                <p className="flex items-center gap-1">:date: {mealTrainInfo.dates}</p>
                <p className="flex items-center gap-1">:busts_in_silhouette: {mealTrainInfo.people}</p>
                <p className="flex items-center gap-1">:clock1: משלוח מועדף: {mealTrainInfo.deliveryTime}</p>
                <p><strong>אלרגיות והגבלות:</strong> {mealTrainInfo.dietaryRestrictions}</p>
                <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>התקדמות ההרשמות</span>
                        <span>6/8 ארוחות</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[75%]"></div>
                    </div>
                </div>
            </div>
New
1:31
<div className="bg-white shadow rounded-lg p-4 mb-6">
                <h3 className="text-md font-semibold mb-2">ניהול רכבת הארוחות</h3>
                <div className="flex gap-2 flex-wrap">
                    <button className="bg-blue-600 text-white rounded px-4 py-2" onClick={editMealTrain}>ערוך פרטים</button>
                    <button className="bg-gray-200 text-gray-800 rounded px-4 py-2" onClick={toggleShareModal}>שתף</button>
                    <button className="bg-gray-200 text-gray-800 rounded px-4 py-2" onClick={openUpdateModal}>שלח עדכון</button>
                </div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
                <h3 className="text-md font-semibold mb-3">לוח זמנים - התנדבויות</h3>
                <div className="flex justify-between items-center border rounded p-3 mb-2">
                    <div>
                        <p className="font-medium">יום חמישי, 19 בדצמבר</p>
                        <p className="text-sm text-green-600">זמין להתנדבות</p>
                    </div>
                    <button className="bg-green-100 text-green-800 px-3 py-1 rounded hover:bg-green-200" onClick={() => volunteerForDate('יום חמישי, 19 בדצמבר')}>
                        התנדב
                    </button>
                </div>
            </div>
            {modalOpen && (
                <Modal onClose={closeVolunteerModal}>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold">התנדבות לארוחה</h2>
                        <button onClick={closeVolunteerModal}>×</button>
                    </div>
                    <div className="bg-gray-100 p-2 rounded mb-4 text-sm">:date: {selectedDate}</div>
                    <label className="block text-sm font-semibold mb-1">השם שלכם</label>
                    <input type="text" className="w-full mb-4 p-2 border rounded" value={volunteerName} onChange={e => setVolunteerName(e.target.value)} />
                    <label className="block text-sm font-semibold mb-1">מה תביאו?</label>
                    <input type="text" className="w-full mb-4 p-2 border rounded" placeholder="למשל: אורז עם עוף..." value={mealDescription} onChange={e => setMealDescription(e.target.value)} />
                    <label className="block text-sm font-semibold mb-1">מתי להזכיר לכם?</label>
                    <div className="flex gap-2 mb-4">
                        {[1, 2, 3].map(day => (
                            <button key={day} onClick={() => selectReminder(day)} className={`flex-1 border rounded p-2 text-sm ${selectedReminderDays === day ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                {day === 1 ? 'יום לפני' : `${day} ימים לפני`}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <button className="flex-1 py-2 bg-gray-200 rounded" onClick={closeVolunteerModal}>ביטול</button>
                        <button className="flex-1 py-2 bg-blue-600 text-white rounded" onClick={submitVolunteer}>התנדב</button>
                    </div>
                </Modal>
            )}
            {editModalOpen && (
                <Modal onClose={closeEditMealModal}>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold">עריכת פרטי רכבת הארוחות</h2>
                        <button onClick={closeEditMealModal}>×</button>
                    </div>
                    {[
                        { label: 'שם משפחה', field: 'familyName' },
                        { label: 'כתובת', field: 'address' },
                        { label: 'תאריכים', field: 'dates' },
                        { label: 'מבוגרים + ילדים', field: 'people' },
                        { label: 'משלוח מועדף', field: 'deliveryTime' },
                        { label: 'אלרגיות והגבלות', field: 'dietaryRestrictions' },
                    ].map(({ label, field }) => (
                        <div className="mb-3" key={field}>
                            <label className="block text-sm font-semibold mb-1">{label}</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded"
                                value={editFields[field as keyof typeof editFields]}
                                onChange={(e) =>
                                    setEditFields((prev) => ({ ...prev, [field]: e.target.value }))
                                }
                            />
                        </div>
                    ))}
                    <div className="flex gap-2">
                        <button className="flex-1 py-2 bg-gray-200 rounded" onClick={closeEditMealModal}>ביטול</button>
                        <button className="flex-1 py-2 bg-blue-600 text-white rounded" onClick={saveMealTrainEdits}>שמור</button>
                    </div>
                </Modal>
            )}
            {shareModalOpen && (
                <Modal onClose={toggleShareModal}>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold">שתף את רכבת הארוחות</h2>
                        <button onClick={toggleShareModal}>×</button>
                    </div>
                    <div className="space-y-2">
                        <a href={`https://wa.me/?text=${encodeURIComponent(`הצטרפו לרכבת הארוחות של ${mealTrainInfo.familyName}!\nכתובת: ${mealTrainInfo.address}\nתאריכים: ${mealTrainInfo.dates}`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 border rounded hover:bg-green-50">
                            <FaWhatsapp size={20} color="#25D366" /> ווטסאפ
                        </a>
                        <a href={`mailto:?subject=${encodeURIComponent('הצטרפות לרכבת הארוחות')}&body=${encodeURIComponent(`הצטרפו לרכבת הארוחות של ${mealTrainInfo.familyName}!\nכתובת: ${mealTrainInfo.address}\nתאריכים: ${mealTrainInfo.dates}`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 border rounded hover:bg-gray-100">
                            <FaEnvelope size={20} color="#D44638" /> מייל
                        </a>
                        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 border rounded hover:bg-blue-50">
                            <FaFacebook size={20} color="#1877F2" /> פייסבוק
                        </a>
                    </div>
                </Modal>
            )}
            {updateModalOpen && (
                <Modal onClose={closeUpdateModal}>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold">שליחת עדכון למתנדבים</h2>
                        <button onClick={closeUpdateModal}>×</button>
                    </div>
                    <label className="block text-sm font-semibold mb-1">הודעה</label>
                    <textarea rows={5} className="w-full p-2 border rounded mb-4" value={updateMessage} onChange={e => setUpdateMessage(e.target.value)} placeholder="כתוב כאן את העדכון שברצונך לשלוח למתנדבים..." />
                    <div className="flex gap-2">
                        <button className="flex-1 py-2 bg-gray-200 rounded" onClick={closeUpdateModal}>ביטול</button>
                        <button className="flex-1 py-2 bg-blue-600 text-white rounded" onClick={sendUpdate}>שלח</button>
                    </div>
                </Modal>
            )}
            {showToast && (
                <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 whitespace-pre-line">
                    {toastMessage}
                </div>
            )}
        </div>
    );
};
export default Manage;
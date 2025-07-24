
// import { Box, Button, Dialog, DialogTitle, DialogContent, Typography } from '@mui/material';
// import axios from 'axios';
// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { useNavigate } from 'react-router-dom';
// import { Attendee, Event, User, UserEvent } from '@eventix/shared/src/types';
// import { MdDeleteForever } from 'react-icons/md';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { fetchAuthenticatedUser } from '../services/usersService';
// import eventService from '../services/eventsService';
// import { getEventById } from '../services/eventsService';
// import { deleteRequest, getRequest } from '../services/apiServices';
// import 'tailwindcss/tailwind.css';

// type Props = {
//     eventId: string;
// };

// type ShowMenuProps = {
//     eventId: string;
// };

// const API_URL = 'http://localhost:3001';

// const ShowMenu = ({ eventId }: ShowMenuProps) => {
//     const { t }: { t: (key: string) => string } = useTranslation();



//     console.log("eventId שהתקבל:", eventId)
//     // const [menuOpen, setMenuOpen] = useState(false);
//     const [participantsOpen, setParticipantsOpen] = useState(false);
//     // const [menu, setMenu] = useState<any>(null);
//     const [participants, setParticipants] = useState<Attendee[] | null>(null);
//     const [loading, setLoading] = useState(false);
//     const navigate = useNavigate()

//     const handleClose = () => {
//         // setMenuOpen(false);
//         setParticipantsOpen(false);
//         // setMenu(null);
//         setParticipants(null);
//     };

//     const handleOpen = async () => {
//         setLoading(true);
//         setParticipantsOpen(true);
//         try {
//             const data = await fetchEventAttendees(eventId);
//             setParticipants(data);
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };



//     const fetchEventAttendees = async (eventId: string): Promise<Attendee[]> => {
//         const response = await axios.get(`${API_URL}/api/events/${eventId}/attendees`);
//         return (response.data as { data: Attendee[] }).data;
//     };

//     return (
//         <Box>
//             <button
//                 onClick={() => navigate(`/menu/${eventId}`)}
//                 className="m-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//             >
//                 {t('menu')}
//             </button>

//             <button
//                 onClick={handleOpen}
//                 className="m-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//             >
//                 {t('participants')}
//             </button>


//             <Dialog open={participantsOpen} onClose={handleClose}>
//                 <DialogTitle>משתתפים עם הגבלות תזונה </DialogTitle>
//                 <DialogContent>
//                     {loading && <Typography>טוען נתונים...</Typography>}

//                     {!loading && participants && (
//                         <Box>
//                             {participants.map((p, index) => (
//                                 <Typography key={index}>
//                                     {p.name} - {p.dietaryRestrictions?.join(', ') || 'ללא הגבלות'}
//                                 </Typography>
//                             ))}
//                         </Box>
//                     )}
//                 </DialogContent>
//             </Dialog>

//         </Box>
//     );
// };

// export default ShowMenu;
import { Box, Button, Dialog, DialogTitle, DialogContent, Typography, IconButton } from '@mui/material';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Attendee, Event, User, UserEvent } from '@eventix/shared/src/types';
import { MdDeleteForever } from 'react-icons/md';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { fetchAuthenticatedUser } from '../services/usersService';
import eventService from '../services/eventsService';
import { getEventById } from '../services/eventsService';
import { deleteRequest, getRequest } from '../services/apiServices';
import 'tailwindcss/tailwind.css';
type Props = {
    eventId: string;
};
type ShowMenuProps = {
    eventId: string;
};
const API_URL = 'http://localhost:3001';
const ShowMenu = ({ eventId }: ShowMenuProps) => {
    const { t }: { t: (key: string) => string } = useTranslation();
    console.log("eventId שהתקבל:", eventId)
    const [menuOpen, setMenuOpen] = useState(false);
    const [participantsOpen, setParticipantsOpen] = useState(false);
    const [menu, setMenu] = useState<any>(null);
    const [participants, setParticipants] = useState<Attendee[] | null>(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [event, setEvent] = useState<Event | null>(null);
    const [userEventsInEvent, setUserEventsInEvent] = useState<UserEvent[]>([]);
    // Fetch the current user ID to check if the user is the organizer of the event
    useEffect(() => {
        const loadUser = async () => {
            try {
                const user = await fetchAuthenticatedUser();
                setCurrentUser(user);
            } catch (err) {
                console.error('Failed to fetch current user', err);
            }
        };
        loadUser();
    }, []);
    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const eventData = await getEventById(eventId, false);
                setEvent(eventData);
            } catch (err: any) {
                if (err.response?.status === 404) {
                    setEvent(null); // אפשר גם לנווט למסך 404 מותאם
                } else {
                    console.error('שגיאה בקריאת האירוע', err);
                }
            }
        };
        fetchEvent();
    }, [eventId]);
    const currentUserId = currentUser?.id;
    const isAdmin = currentUser?.role === 'administrator';
    const isOrganizer = event && currentUserId === event.createdBy;
    const handleClose = () => {
        setMenuOpen(false);
        setParticipantsOpen(false);
        setMenu(null);
        setParticipants(null);
    };
    const handleOpen = async () => {
        setLoading(true);
        setParticipantsOpen(true);
        try {
            const data = await fetchEventAttendees(eventId);
            setParticipants(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    const fetchEventAttendees = async (eventId: string): Promise<Attendee[]> => {
        const response:any =await getRequest(`/events/${eventId}/attendees`);
        return response.data as Attendee[];
    };
    const handleRemove = async (attendeeId: string, attendeeName: string, isSelf: boolean) => {
        const confirmMessage = isSelf
            ? 'האם אתה בטוח שברצונך לעזוב את האירוע?'
            : `האם אתה בטוח שברצונך להסיר את ${attendeeName}?`;
        const confirmed = window.confirm(confirmMessage);
        if (!confirmed) return;
        try {
            await deleteRequest(`/user_events/remove-user?userIdToDelete=${attendeeId}&eventId=${eventId}`);
            toast.success('המחיקה בוצעה בהצלחה');
            setParticipants((prev) => prev ? prev.filter((p) => p.id !== attendeeId) : null);
        } catch (error) {
            console.error(error);
            toast.error('אירעה שגיאה במחיקה');
        }
    };
    return (
        <Box>
            <Button
                onClick={() => navigate(`/menu/${eventId}`)}
                variant="contained"
                className="m-2 normal-case"
            >
                {t('menu')}
            </Button>
            <Button onClick={handleOpen} variant="contained" className="m-2 normal-case">
                {t('participants')}
            </Button>
            <Dialog open={participantsOpen} onClose={handleClose}>
                <DialogTitle>משתתפים עם הגבלות תזונה </DialogTitle>
                <DialogContent>
                    {loading && <Typography>טוען נתונים...</Typography>}
                                        {!loading && participants && currentUser && event && (
                        <Box>
                            {participants.map((p, index) => {
                                const isSelf = p.id === currentUser.id;
                                const participantIsOrganizer = p.id === event.createdBy;
                                const canRemove =
                                    (!isAdmin && !isOrganizer && isSelf) || // רגיל – את עצמו בלבד
                                    (!isAdmin && isOrganizer && !isSelf) || // מארגן – אחרים בלבד
                                    (isAdmin && !participantIsOrganizer);   // אדמין – כולם חוץ ממארגן
                                return (
                                    <Box
                                        key={p.id}
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        mb={1}
                                    >
                                        <Typography>
                                            {p.name} - {p.dietaryRestrictions?.join(', ') || 'ללא הגבלות'}
                                        </Typography>
                                        {canRemove && (
                                            <IconButton
                                                color="error"
                                                onClick={() => handleRemove(p.id, p.name, isSelf)}
                                            >
                                                <MdDeleteForever size={20} />
                                            </IconButton>
                                        )}
                                    </Box>
                                );
                            })}
                        </Box>
                    )}
                </DialogContent>
            </Dialog>
        </Box>
    );
};
export default ShowMenu;
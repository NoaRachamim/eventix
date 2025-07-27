
import { Box, Button, Dialog, DialogTitle, DialogContent, Typography } from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Attendee } from '@eventix/shared/src/types';
import 'tailwindcss/tailwind.css';


type Props = {
    eventId: string;
};

type ShowMenuProps = {
    eventId: string;
};

// const API_URL = 'http://localhost:3001';
const backendUrl = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${backendUrl}`;

const ShowMenu = ({ eventId }: ShowMenuProps) => {
    const { t }: { t: (key: string) => string } = useTranslation();



    console.log("eventId שהתקבל:", eventId)
    // const [menuOpen, setMenuOpen] = useState(false);
    const [participantsOpen, setParticipantsOpen] = useState(false);
    // const [menu, setMenu] = useState<any>(null);
    const [participants, setParticipants] = useState<Attendee[] | null>(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    const handleClose = () => {
        // setMenuOpen(false);
        setParticipantsOpen(false);
        // setMenu(null);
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
        const response = await axios.get(`${API_URL}/api/events/${eventId}/attendees`);
        return (response.data as { data: Attendee[] }).data;
    };

    return (
        <Box>
            <button
                onClick={() => navigate(`/menu/${eventId}`)}
                className="m-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
                {t('menu')}
            </button>

            <button
                onClick={handleOpen}
                className="m-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
                {t('participants')}
            </button>


            <Dialog open={participantsOpen} onClose={handleClose}>
                <DialogTitle>משתתפים עם הגבלות תזונה </DialogTitle>
                <DialogContent>
                    {loading && <Typography>טוען נתונים...</Typography>}

                    {!loading && participants && (
                        <Box>
                            {participants.map((p, index) => (
                                <Typography key={index}>
                                    {p.name} - {p.dietaryRestrictions?.join(', ') || 'ללא הגבלות'}
                                </Typography>
                            ))}
                        </Box>
                    )}
                </DialogContent>
            </Dialog>

        </Box>
    );
};

export default ShowMenu;
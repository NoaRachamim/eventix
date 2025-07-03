import { Box, Button, Dialog, DialogTitle, DialogContent, Typography } from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
type ShowMenuProps = {
    eventId: string;
};
const API_URL = 'http://localhost:3001';
const ShowMenu = ({ eventId }: ShowMenuProps) => {
    const { t }: { t: (key: string) => string } = useTranslation();
    console.log("eventId שהתקבל:", eventId)
    const [menuOpen, setMenuOpen] = useState(false);

    const [menu, setMenu] = useState<any>(null);

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleClose = () => {
        setMenuOpen(false);
        setMenu(null);
    };

    return (
        <Box>
            <Button
                onClick={() => navigate(`/menu/${eventId}`)}
                variant="contained"
                className="m-2"
            >
                {t('EventDetails.menu')}
            </Button>

        </Box>
    );
};
export default ShowMenu;

import { Box } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import 'tailwindcss/tailwind.css';


type Props = {
    eventId: string;
};

type ShowMenuProps = {
    eventId: string;
};



const ShowMenu = ({ eventId }: ShowMenuProps) => {
    const { t, i18n }: { t: (key: string) => string; i18n: any } = useTranslation();
    const navigate = useNavigate();

    return (
        <Box>
            {/* Fixed Menu Button - Bottom of Screen */}
            <button
                onClick={() => navigate(`/menu/${eventId}`)}
                className={`fixed bottom-4 z-50 p-4 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-all duration-200 shadow-black/50 ${
                    i18n.language === 'he' ? 'left-4' : 'right-4'
                }`}
            >
                {t('menu')}
            </button>



        </Box>
    );
};

export default ShowMenu;
import React from 'react';
import { useTranslation } from 'react-i18next';
import { MealTrains } from '@eventix/shared';

import { format, differenceInCalendarDays } from 'date-fns';
import { he, enUS } from 'date-fns/locale';
import i18n from '../../i18n/i18n';

// פונקציה לפורמט תאריכים רב לשוני
function formatDateRange(startDate: Date | string, endDate: Date | string, language: string): string {
    const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
    const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return '---';

    const locale = language.startsWith('he') ? he : enUS;
    const startDay = format(start, 'd', { locale });
    const endDay = format(end, 'd', { locale });
    const monthName = format(end, 'LLLL', { locale });
    const daysCount = differenceInCalendarDays(end, start) + 1;

    if (language.startsWith('he')) {
        const dayLabel = daysCount === 1 ? 'יום' : 'ימים';
        return `${endDay}-${startDay} ב${monthName} (${daysCount} ${dayLabel})`;
    } else {
        const dayLabel = daysCount === 1 ? 'day' : 'days';
        return `${startDay}-${endDay} ${monthName} (${daysCount} ${dayLabel})`;
    }
}



interface Props {
    train: MealTrains;
}

export default function MealTrainCard({ train }: Props) {
    const { t }: { t: (key: string) => string } = useTranslation();

    const language = i18n.language;
    let formattedDateRange = '---';

    if (train.startDate && train.endDate) {
        formattedDateRange = formatDateRange(train.startDate, train.endDate, language);
    }
    

    return (
        <div className="bg-white rounded-xl shadow mb-4 overflow-hidden">
            <div className="p-4 border-b">
                <div className="text-lg font-bold text-gray-800 mb-1">{train.name}</div>
                <div className="text-sm text-gray-500">{t('MealTrainCard.date_range')}: {formattedDateRange}</div>
            </div>

            <div className="px-4 pb-4 pt-2 text-sm text-gray-700 space-y-2">
                <div className="flex items-center">
                    <div className="w-4 ml-2">📍</div>
                    <div>{train.address}</div>
                </div>
                {/* <div className="flex items-center">
                   <div className="w-4 ml-2">📅</div>
                    <div className="font-bold">{train.dateRange}</div>
                 </div> */}
                <div className="flex items-center">
                    <div className="w-4 ml-2">👥</div>
                    <div>{t('MealTrainCard.people_count')}: {train.adults} {t('MealTrainCard.adults')} + {train.childrens} {t('MealTrainCard.children')}</div>
                </div>
                <div className="flex items-center">
                    <div className="w-4 ml-2">🕐</div>
                    <div>{t('MealTrainCard.delivery_time')}: {train.deliveryTime}</div>
                </div>
                <div className="flex items-center">
                    <div className="w-4 ml-2">🥗</div>
                    <div>{t('MealTrainCard.dietary_info')}: {train.dietaryInfo}</div>
                </div>

                <div className="mt-3 flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-semibold">
                        {t('MealTrainCard.view')}
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-semibold">
                        {t('MealTrainCard.share')}
                    </button>
                </div>
            </div>
        </div>
    );
}

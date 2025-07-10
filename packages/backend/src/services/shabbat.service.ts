import { getUpcomingShabbatsFromCalendar } from './calendar.service';
import { supabase } from './database.service'; 
import moment from 'moment-timezone'; 

// ממשקים עבור מבנה הנתונים הסופי לפרונטאנד
interface ShabbatDataForFrontend {
    dateEnglish: string;
    dateHebrew: string;
    parasha: string;
    locations: LocationDataForFrontend[];
}

interface LocationDataForFrontend {
    type: string;
    name: string;
    subtitle: string;
    people: string;
    myStatus: string;
}

export const shabbatService = {
    /**
     * מחזירה רשימה של שבתות קרובות, כולל מיקומים ותכניות עבור המשתמש המחובר.
     *
     * @param userId ה-ID של המשתמש המחובר (כפי שמגיע מ-req.user.userId).
     * @param limit מספר השבתות המקסימלי להחזרה (ברירת מחדל: 4).
     * @param offset מספר השבתות לדלג עליהן (עבור "טען עוד").
     * @returns מערך של אובייקטי ShabbatDataForFrontend.
     */
    getAllUpcomingShabbats: async (userId: string, limit: number = 4, offset: number = 0): Promise<ShabbatDataForFrontend[]> => {
        try {
            const { data: userData, error: userError } = await supabase
                .from('users')
                .select('account_id')
                .eq('id', userId)
                .single(); //  מצפים לרשומה אחת

            if (userError) {
                console.error('Error fetching user account_id:', userError.message);
                throw new Error('Failed to retrieve user account information.');
            }

            if (!userData || !userData.account_id) {
                console.warn(`User ${userId} not found or has no account_id.`);
                return []; 
            }
            const accountId = userData.account_id;


            const allCalendarShabbats = getUpcomingShabbatsFromCalendar(new Date(), offset + limit + 2);
            const selectedShabbats = allCalendarShabbats.slice(offset, offset + limit);

            if (selectedShabbats.length === 0) {
                return [];
            }

            const { data: locationsData, error: locationsError } = await supabase
                .from('locations')
                .select('id, name, address, location_type')
                .eq('account_id', accountId); // שימוש ב-accountId שזה עתה שלפנו

            if (locationsError) {
                console.error('Error fetching locations:', locationsError.message);
                throw new Error('Failed to retrieve location data.');
            }
            const allUserLocations = locationsData || [];


            if (allUserLocations.length === 0) {
                return selectedShabbats.map(shabbat => ({
                    dateEnglish: shabbat.dateEnglish,
                    dateHebrew: shabbat.dateHebrew,
                    parasha: shabbat.parasha,
                    locations: []
                }));
            }

            const userLocationIds = allUserLocations.map((loc: { id: string; }) => loc.id);
            const shabbatDatesStrings = selectedShabbats.map(s => moment(s.date).format('YYYY-MM-DD'));

            if (userLocationIds.length === 0 || shabbatDatesStrings.length === 0) {
                return selectedShabbats.map(shabbat => ({
                    dateEnglish: shabbat.dateEnglish,
                    dateHebrew: shabbat.dateHebrew,
                    parasha: shabbat.parasha,
                    locations: []
                }));
            }

            // שאילתה אחת לטבלת 'plans' שתכיל את כל הנתונים שאנחנו צריכים
            const { data: plansData, error: plansError } = await supabase
                .from('plans')
                .select('id, location_id, date, status, account_id') // הוספנו account_id כדי לסנן לפי המשתמש המחובר
                .in('location_id', userLocationIds) // סינון לפי מיקומי המשתמש
                .in('date', shabbatDatesStrings); // סינון לפי תאריכי השבת

            if (plansError) {
                console.error('Error fetching plans:', plansError.message);
                throw new Error('Failed to retrieve plans data.');
            }
            const allRelevantPlans = plansData || [];

            const finalShabbats: ShabbatDataForFrontend[] = [];

            for (const shabbat of selectedShabbats) {
                const currentShabbatDate = shabbat.date;
                const currentShabbatDateString = moment(currentShabbatDate).format('YYYY-MM-DD');

                const locationsForThisShabbat: LocationDataForFrontend[] = [];

                for (const userLocation of allUserLocations) {
                    const locationId = userLocation.id;

                    // מציאת כל התכניות  עבור המיקום והתאריך הספציפיים של השבת
                    const plansForThisLocationAndShabbat = allRelevantPlans.filter(
                        (p: { location_id: any; date: string | Date; }) =>
                            p.location_id === locationId && moment(p.date).format('YYYY-MM-DD') === currentShabbatDateString
                    );

                    // myStatus: מציאת הסטטוס האישי של המשתמש למיקום ולשבת זו מתוך טבלת PLANS
                    let myStatusValue = '?';
                    const userPlanForThisShabbatAndLocation = plansForThisLocationAndShabbat.find(
                        (p: { account_id: string; }) => p.account_id === accountId
                    );

                    if (userPlanForThisShabbatAndLocation && userPlanForThisShabbatAndLocation.status) {
                        myStatusValue = userPlanForThisShabbatAndLocation.status;
                    }
                    
                    // peopleCount: ספירת אנשים רשומים למיקום ולשבת זו
                    const peopleCount = plansForThisLocationAndShabbat.length;


                    locationsForThisShabbat.push({
                        type: userLocation.location_type || 'home',
                        name: userLocation.name,
                        subtitle: userLocation.address,
                        people: `${peopleCount} people`, 
                        myStatus: myStatusValue
                    });
                }

                finalShabbats.push({
                    dateEnglish: shabbat.dateEnglish,
                    dateHebrew: shabbat.dateHebrew,
                    parasha: shabbat.parasha,
                    locations: locationsForThisShabbat
                });
            }

            return finalShabbats;

        } catch (error) {
            console.error('Error in shabbatService.getAllUpcomingShabbats:', error);
            // חשוב לזרוק שגיאה עם הודעה כללית למשתמש
            throw new Error('Failed to fetch upcoming shabbats due to a service error. Please try again later.');
        }
    },
};
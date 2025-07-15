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
    
    //אפרת עזאני
    /**
   * מחזירה את המיקומים של המשתמש עבור שבת מסוימת,
   * כולל סטטוס אישי ומידע על קשרים שהולכים או מתלבטים.
   *
   * @param accountId מזהה החשבון של המשתמש
   * @param date תאריך השבת בפורמט YYYY-MM-DD
   */
    getShabbatDecisionData: async (accountId: string, date: string) => {
        try {
            //  שלב 1: שליפת כל המיקומים של המשתמש כולל כתובת
            const { data: locationsData, error: locationsError } = await supabase
                .from('locations')
                .select('id, name, location_type, address')
                .eq('account_id', accountId);

            if (locationsError) {
                console.error('Error fetching locations:', locationsError.message);
                throw new Error('Failed to retrieve locations.');
            }

            const locations = locationsData || [];

            //  שלב 2: שליפת הקשרים של המשתמש
            const { data: connectionsData, error: connectionsError } = await supabase
                .from('location_connections')
                .select('account_b_id')
                .eq('account_a_id', accountId);

            if (connectionsError) {
                console.error('Error fetching connections:', connectionsError.message);
                throw new Error('Failed to retrieve connections.');
            }

            const connectionAccountIds = (connectionsData || []).map(
                (conn: { account_b_id: string }) => conn.account_b_id
            );

            //  שלב 2.5: שליפת השמות של הקשרים
            let accountNamesMap = new Map<string, string>();
            if (connectionAccountIds.length > 0) {
                const { data: accountsData, error: accountsError } = await supabase
                    .from('accounts')
                    .select('id, full_name')
                    .in('id', connectionAccountIds);

                if (accountsError) {
                    console.error('Error fetching account names:', accountsError.message);
                    throw new Error('Failed to retrieve account names.');
                }

                accountNamesMap = new Map<string, string>(
                    (accountsData || []).map((a: { id: string; full_name: string }) => [
                        a.id,
                        a.full_name,
                    ])
                );
            }

            //  שלב 3: שליפת התכניות
            const { data: plansData, error: plansError } = await supabase
                .from('plans')
                .select('account_id, location_id, status')
                .eq('date', date)
                .in('account_id', [accountId, ...connectionAccountIds]);

            if (plansError) {
                console.error('Error fetching plans:', plansError.message);
                throw new Error('Failed to retrieve plans.');
            }

            const plans = plansData || [];

            //  שלב 4: בניית התוצאה
            const result = {
                date,
                locations: [] as {
                    id: string;
                    name: string;
                    type: string;
                    subtitle: string;
                    status: string | null;
                    confirmed: string[];
                    tentative: string[];
                }[],
                away: false,
            };

            //  שלב 5: עבור כל מיקום – חיבור סטטוס אישי ורשימת קשרים
            for (const location of locations) {
                const locationId = location.id;

                const myPlan = plans.find(
                    (p) => p.account_id === accountId && p.location_id === locationId
                );
                const status = myPlan?.status || null;

                const confirmed = plans
                    .filter(
                        (p) =>
                            p.location_id === locationId &&
                            p.account_id !== accountId &&
                            p.status === 'going'
                    )
                    .map(
                        (p) =>
                            accountNamesMap.get(p.account_id) ||
                            `Account ${p.account_id}`
                    );

                const tentative = plans
                    .filter(
                        (p) =>
                            p.location_id === locationId &&
                            p.account_id !== accountId &&
                            p.status === 'tentative'
                    )
                    .map(
                        (p) =>
                            accountNamesMap.get(p.account_id) ||
                            `Account ${p.account_id}`
                    );

                result.locations.push({
                    id: locationId,
                    name: location.name,
                    type: location.location_type || 'home',
                    subtitle: location.address || '',
                    status,
                    confirmed,
                    tentative,
                });
            }

            // "away" שלב 6: בדיקה אם המשתמש סימן שהוא 
            const isaway = plans.some(
                (p) => p.account_id === accountId && p.status === 'away'
            );
            result.away = isaway;

            //  שלב 7: החזרת התוצאה
            return result;
        } catch (error) {
            console.error('Error in shabbatService.getShabbatDecisionData:', error);
            throw new Error('Failed to fetch Shabbat decision data.');
        }
    },

    savePlan: async (
        accountId: string,
        date: string,
        locationId: string | null,
        status: 'going' | 'maybe' | 'away'
    ): Promise<{ success: boolean; message?: string }> => {

        if (!['going', 'maybe', 'away'].includes(status)) {
            return { success: false, message: 'Invalid status' };
        }

        const planDate = moment(date, 'YYYY-MM-DD');
        if (!planDate.isValid() || planDate.isBefore(moment(), 'day')) {
            return { success: false, message: 'Invalid or past date' };
        }

        if (status !== 'away') {
            if (!locationId) {
                return { success: false, message: 'locationId is required for going or maybe' };
            }

            const { data: locationData, error: locationError } = await supabase
                .from('locations')
                .select('id, account_id')
                .eq('id', locationId)
                .single();

            if (locationError || !locationData || locationData.account_id !== accountId) {
                return { success: false, message: 'Invalid locationId' };
            }
        }

        if (status === 'going' || status === 'away') {
            await supabase
                .from('plans')
                .delete()
                .eq('account_id', accountId)
                .eq('date', planDate.format('YYYY-MM-DD'));

            await supabase
                .from('plans')
                .insert({
                    account_id: accountId,
                    location_id: status === 'away' ? null : locationId,
                    date: planDate.format('YYYY-MM-DD'),
                    status,
                    created_at: new Date().toISOString()
                });

        } else if (status === 'maybe') {
            const { data: existingPlans, error: existingError } = await supabase
                .from('plans')
                .select('id')
                .eq('account_id', accountId)
                .eq('location_id', locationId)
                .eq('date', planDate.format('YYYY-MM-DD'))
                .eq('status', 'maybe');

            if (existingError) {
                return { success: false, message: 'Error checking existing plans' };
            }

            if (!existingPlans || existingPlans.length === 0) {
                await supabase
                    .from('plans')
                    .insert({
                        account_id: accountId,
                        location_id: locationId,
                        date: planDate.format('YYYY-MM-DD'),
                        status: 'maybe',
                        created_at: new Date().toISOString()
                    });
            }
        }

        return { success: true };
    }

};
import { getUpcomingShabbatsFromCalendar } from './calendar.service';
import { supabase } from './database.service';
import moment from 'moment-timezone';

// // ממשקים עבור מבנה הנתונים הסופי לפרונטאנד
// interface ShabbatDataForFrontend {
//     dateEnglish: string;
//     dateHebrew: string;
//     parasha: string;
//     locations: LocationDataForFrontend[];
// }

// interface LocationDataForFrontend {
//     type: string;
//     name: string;
//     subtitle: string;
//     people: string;
//     myStatus: string;
// }
import { ShabbatDataForFrontend } from '../../../shared/src/types';
import { LocationDataForFrontend } from '../../../shared/src/types';

export const shabbatService = {
    getAllUpcomingShabbats: async (
        userId: string,
        limit: number = 4,
        offset: number = 0
    ): Promise<ShabbatDataForFrontend[]> => {
        try {
            // שליפת account_id של המשתמש
            const { data: userData, error: userError } = await supabase
                .from('users')
                .select('account_id')
                .eq('id', userId)
                .single();

            if (userError) {
                console.error('Error fetching user account_id:', userError.message);
                throw new Error('Failed to retrieve user account information.');
            }
            if (!userData || !userData.account_id) {
                console.warn(`User ${userId} not found or has no account_id.`);
                return [];
            }
            const accountId = userData.account_id;

            // קבלת שבתות מהלוח
            const allCalendarShabbats = getUpcomingShabbatsFromCalendar(new Date(), offset + limit + 2);
            const selectedShabbats = allCalendarShabbats.slice(offset, offset + limit);

            if (selectedShabbats.length === 0) {
                return [];
            }

            // שליפת מיקומי המשתמש
            const { data: locationsData, error: locationsError } = await supabase
                .from('locations')
                .select('id, name, address, location_type')
                .eq('account_id', accountId);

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

            const userLocationIds = allUserLocations.map(loc => loc.id);
            const shabbatDatesStrings = selectedShabbats.map(s => moment(s.date).format('YYYY-MM-DD'));

            if (userLocationIds.length === 0 || shabbatDatesStrings.length === 0) {
                return selectedShabbats.map(shabbat => ({
                    dateEnglish: shabbat.dateEnglish,
                    dateHebrew: shabbat.dateHebrew,
                    parasha: shabbat.parasha,
                    locations: []
                }));
            }

            // שליפת תוכניות (plans) לכל התאריכים הנבחרים, בלי לסנן לפי location_id
            const { data: plansData, error: plansError } = await supabase
                .from('plans')
                .select('id, location_id, date, status, account_id')
                .in('date', shabbatDatesStrings);

            if (plansError) {
                console.error('Error fetching plans:', plansError.message);
                throw new Error('Failed to retrieve plans data.');
            }
            const allRelevantPlans = plansData || [];

            // ➕ הוספת שליפת location_connections
            const { data: locationConnectionsData, error: locationConnectionsError } = await supabase
                .from('location_connections')
                .select('*');

            if (locationConnectionsError) {
                console.error('Error fetching location connections:', locationConnectionsError.message);
                throw new Error('Failed to retrieve location connection data.');
            }
            const locationConnections = locationConnectionsData || [];

            // שליפת שמות חשבונות למיפוי account_id => name
            const allAccountIdsInPlans = Array.from(new Set(allRelevantPlans.map(p => p.account_id)));
            let accountsMap: Map<string, string> = new Map();

            if (allAccountIdsInPlans.length > 0) {
                const { data: accountsNamesData, error: accountsNamesError } = await supabase
                    .from('accounts')
                    .select('id, name')
                    .in('id', allAccountIdsInPlans);

                if (accountsNamesError) {
                    console.error('Error fetching account names for plans:', accountsNamesError.message);
                } else {
                    accountsNamesData?.forEach(account => {
                        accountsMap.set(account.id, account.name);
                    });
                }
            }

            const finalShabbats: ShabbatDataForFrontend[] = [];

            for (const shabbat of selectedShabbats) {
                const currentShabbatDate = shabbat.date;
                const currentShabbatDateString = moment(currentShabbatDate).format('YYYY-MM-DD');

                const locationsForThisShabbat: LocationDataForFrontend[] = [];

                for (const userLocation of allUserLocations) {
                    const locationId = userLocation.id;

                    // סינון תוכניות לפי קשרים ב-location_connections
                    const plansForThisLocationAndShabbat = allRelevantPlans.filter(plan => {
                        const planDateStr = moment(plan.date).format('YYYY-MM-DD');
                        if (planDateStr !== currentShabbatDateString) return false;

                        // בדיקה בטבלת location_connections האם יש קשר בין המשתמש + מיקום לבין המשתמש + מיקום של התוכנית
                        return locationConnections.some(conn =>
                            conn.account_a_id === accountId &&
                            conn.location_a_id === locationId &&
                            conn.account_b_id === plan.account_id &&
                            conn.location_b_id === plan.location_id
                        );
                    });

                    // מציאת הסטטוס שלי (של המשתמש המחובר) באותו מיקום ושבת
                    let myStatusValue = '?';
                    const userPlanForThisShabbatAndLocation = plansForThisLocationAndShabbat.find(
                        p => p.account_id === accountId
                    );
                    if (userPlanForThisShabbatAndLocation?.status) {
                        myStatusValue = userPlanForThisShabbatAndLocation.status;
                    }

                    // peopleCount: ספירת אנשים רשומים למיקום ולשבת זו
                    const peopleCount = plansForThisLocationAndShabbat.length;

                    let confirmedCount = 0;
                    let pendingCount = 0;
                    const confirmedNames: string[] = [];
                    const pendingNames: string[] = [];

                    for (const plan of plansForThisLocationAndShabbat) {
                        const accountName = accountsMap.get(plan.account_id) || `חשבון ${plan.account_id.substring(0, 4)}`;
                        if (plan.status === 'going') {
                            confirmedCount++;
                            confirmedNames.push(accountName);
                        } else if (plan.status === 'maybe') {
                            pendingCount++;
                            pendingNames.push(accountName);
                        }
                    }

                    locationsForThisShabbat.push({
                        type: userLocation.location_type || 'home',
                        name: userLocation.name,
                        subtitle: userLocation.address,
                        // people: `${peopleCount} people`,
                        // myStatus: myStatusValue
                        myStatus: myStatusValue,
                        confirmedCount,
                        pendingCount,
                        confirmedNames,
                        pendingNames,
                    });
                }

                finalShabbats.push({
                    dateEnglish: shabbat.dateEnglish,
                    dateHebrew: shabbat.dateHebrew,
                    parasha: shabbat.parasha,
                    locations: locationsForThisShabbat,
                });
            }

            return finalShabbats;

        } catch (error) {
            console.error('Error in shabbatService.getAllUpcomingShabbats:', error);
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
    /**
     * שומר או מעדכן את החלטת המשתמש לשבת נתונה.
     * אם קיימת כבר החלטה (plan) לשבת הזו – היא תעודכן.
     * אם לא קיימת – תתווסף חדשה.
     *
     * ההחלטה כוללת את החשבון של המשתמש, התאריך, המיקום והסטטוס (going / maybe / away).
     */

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


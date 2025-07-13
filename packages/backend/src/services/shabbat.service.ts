import { getUpcomingShabbatsFromCalendar } from './calendar.service';
import { supabase } from './database.service';
import moment from 'moment-timezone';

// ממשקים עבור מבנה הנתונים הסופי לפרונטאנד
export interface ShabbatDataForFrontend {
    dateEnglish: string;
    dateHebrew: string;
    parasha: string;
    locations: LocationDataForFrontend[];
}

export interface LocationDataForFrontend {
    type: string;
    name: string;
    subtitle: string;
    myStatus: string;
    confirmedCount: number;
    pendingCount: number;
    confirmedNames: string[];
    pendingNames: string[];
}


export const shabbatService = {
    getAllUpcomingShabbats: async (userId: string, limit: number = 4, offset: number = 0): Promise<ShabbatDataForFrontend[]> => {
        try {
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


            const allCalendarShabbats = getUpcomingShabbatsFromCalendar(new Date(), offset + limit + 2);
            const selectedShabbats = allCalendarShabbats.slice(offset, offset + limit);

            if (selectedShabbats.length === 0) {
                return [];
            }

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

            // שליפת Plans
            const { data: plansData, error: plansError } = await supabase
                .from('plans')
                .select('id, location_id, date, status, account_id') // account_id קיים ב-plans
                .in('location_id', userLocationIds)
                .in('date', shabbatDatesStrings);

            if (plansError) {
                console.error('Error fetching plans:', plansError.message);
                throw new Error('Failed to retrieve plans data.');
            }
            const allRelevantPlans = plansData || [];

            // שליפת שמות החשבונות (account_names) הרלוונטיים מטבלת accounts
            const allAccountIdsInPlans = Array.from(new Set(allRelevantPlans.map((p: any) => p.account_id)));
            let accountsMap: Map<string, string> = new Map(); // מפה של account_id לשם חשבון

            if (allAccountIdsInPlans.length > 0) {
                const { data: accountsNamesData, error: accountsNamesError } = await supabase
                    .from('accounts') // טבלת החשבונות - כפי שמוצג בתמונה
                    .select('id, name') // שדות id ו-name מטבלת accounts - כפי שמוצג בתמונה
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

                    const plansForThisLocationAndShabbat = allRelevantPlans.filter(
                        (p: { location_id: any; date: string | Date; }) =>
                            p.location_id === locationId && moment(p.date).format('YYYY-MM-DD') === currentShabbatDateString
                    );

                    let myStatusValue = '?';
                    const userPlanForThisShabbatAndLocation = plansForThisLocationAndShabbat.find(
                        (p: { account_id: string; }) => p.account_id === accountId
                    );

                    if (userPlanForThisShabbatAndLocation && userPlanForThisShabbatAndLocation.status) {
                        myStatusValue = userPlanForThisShabbatAndLocation.status;
                    }

                    let confirmedCount = 0;
                    let pendingCount = 0;
                    const confirmedNames: string[] = [];
                    const pendingNames: string[] = [];

                    for (const plan of plansForThisLocationAndShabbat) {
                        // משתמשים ב-plan.account_id כדי למצוא את השם ב-accountsMap
                        const accountName = accountsMap.get(plan.account_id) || `חשבון ${plan.account_id.substring(0, 4)}`;
                        if (plan.status === 'confirmed') {
                            confirmedCount++;
                            confirmedNames.push(accountName);
                        } else if (plan.status === 'pending') {
                            pendingCount++;
                            pendingNames.push(accountName);
                        }
                    }

                    // --- תיקון שגיאת הכתיב: locationsForThisShabbat במקום locationsForThisShabbats ---
                    locationsForThisShabbat.push({
                        type: userLocation.location_type || 'home',
                        name: userLocation.name,
                        subtitle: userLocation.address,
                        myStatus: myStatusValue,
                        confirmedCount: confirmedCount,
                        pendingCount: pendingCount,
                        confirmedNames: confirmedNames,
                        pendingNames: pendingNames,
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
            throw new Error('Failed to fetch upcoming shabbats due to a service error. Please try again later.');
        }
    },
};
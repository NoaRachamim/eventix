import { getUpcomingShabbatsFromCalendar } from './calendar.service';
import { supabase } from './database.service';
import moment from 'moment-timezone';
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
    

};

export const getSharedLocationsByUser = async (userId: string) => {
  const { data, error } = await supabase
    .from('location_connections')
    .select(`
      id,
      created_at,
      location_b:location_b_id (
        id,
        name,
        address
      ),
      account_b:account_b_id (
        id,
        full_name,
        email
      )
    `)
    .eq('account_a_id', userId);

  if (error) throw new Error(error.message);
  return data;
}

export const deleteLocationShare = async (accountAId: string, accountBId: string) => {
  const { error } = await supabase
    .from('location_connections')
    .delete()
    .eq('account_a_id', accountAId)
    .eq('account_b_id', accountBId);

  if (error) throw new Error(error.message);
}

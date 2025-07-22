import { supabase } from './database.service';

export async function getMealTrainsForUser(userId: string) {
  console.log('getMealTrainsForUser called with userId:', userId);

  // שליפת כל ה-meal_train_id שבהם המשתמש מתנדב
  const { data: volunteerDates } = await supabase
    .from('meal_train_dates')
    .select('meal_train_id')
    .eq('volunteer_user_id', userId);

  const volunteerTrainIds = volunteerDates?.map((row: any) => row.meal_train_id) || [];
  console.log('volunteerTrainIds:', volunteerTrainIds);

  // שליפת כל ה-meal trains שהמשתמש אדמין בהם
  const { data: adminTrains, error: adminError } = await supabase
    .from('meal_trains')
    .select(`
      id,
      name,
      address,
      start_date,
      end_date,
      people_count,
      dietary_info,
      delivery_time,
      admin_user_id,
      created_at
    `)
    .eq('admin_user_id', userId);

  if (adminError) throw adminError;
  console.log('adminTrains:', adminTrains);

  // שליפת כל ה-meal trains שהמשתמש מתנדב בהם
  let volunteerTrains: any[] = [];
  if (volunteerTrainIds.length) {
    const { data: vData, error: vError } = await supabase
      .from('meal_trains')
      .select(`
        id,
        name,
        address,
        start_date,
        end_date,
        people_count,
        dietary_info,
        delivery_time,
        admin_user_id,
        created_at
      `)
      .in('id', volunteerTrainIds);

    if (vError) throw vError;
    volunteerTrains = vData || [];
    console.log('volunteerTrains:', volunteerTrains);
  }

  // איחוד ומיון (הסרת כפילויות)
  const allTrains = [...(adminTrains || []), ...volunteerTrains]
    .filter((v, i, a) => a.findIndex(t => t.id === v.id) === i)
    .sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
  console.log('allTrains:', allTrains);

  // שליפת שמות אדמינים
  const adminIds = [...new Set(allTrains.map((m: any) => m.admin_user_id))];
  console.log('adminIds:', adminIds);

  const { data: admins } = await supabase
    .from('users')
    .select('id, name')
    .in('id', adminIds);

  console.log('admins:', admins);

  // מיפוי סופי עם role
  const result = allTrains.map((m: any) => {
    let role = 'viewer';
    if (m.admin_user_id === userId) role = 'admin';
    else if (volunteerTrainIds.includes(m.id)) role = 'volunteer';

    return {
      ...m,
      admin_name: admins?.find((a: any) => a.id === m.admin_user_id)?.name || '',
      role,
    };
  });

  console.log('Final result:', result);
  return result;
  }
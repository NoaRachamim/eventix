import { Router } from 'express';
import { Event, EventsResponse, EventResponse } from '@eventix/shared';
import { databaseService } from '../services/database';

const useDatabase = !!(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Team Dinner',
    description: 'Monthly team dinner at Italian restaurant',
    location: '123 Main St, City',
    datetime: new Date('2024-04-15T19:00:00'),
    language: 'en',
    mealType: 'meat',
    expectedCount: 10,
    actualCount: 0,
    createdBy: 'user1',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'Vegan Potluck',
    description: 'Bring your favorite vegan dish to share',
    location: '456 Park Ave, City',
    datetime: new Date('2024-04-20T18:00:00'),
    language: 'en',
    mealType: 'vegan',
    expectedCount: 15,
    actualCount: 0,
    createdBy: 'user2',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];
///אני
 async function addPersonToEvent(id:String) {
    try {
        let event:Event |null
        if(useDatabase){
          //מקומי עובד
            const event= mockEvents.find(e=>e.id==id)
            if(!event){
                console.log("dont find this event")
                return false
            }
            event.actualCount+=1
            
            console.log(mockEvents.find(e=>e.id==id)?.actualCount)
             


            //for db
            // const supabaseUrl = process.env.SUPABASE_URL;
            // const events= await databaseService.getEventById(id);
            // if (!events) {
            // throw new Error(`Event with ID ${id} not found`);
  //          }

  //          const newCount = (events.actualCount || 0) + 1;

  //          const { data, error } = await databaseService.getClient()
  //           .from(events)
  //           .update({
  //           actual_count: newCount  
  //            })
  //          .eq('id', id)
  //          .select()
  //          .single();

  //          if (error) {
  //   console.error('Failed to update actualCount:', error);
  //   throw new Error('Could not update actualCount');
  // }
//????
  // שלב 3: החזרת האירוע המעודכן עם שמות ב־camelCase
  // return Object.fromEntries(
  //   Object.entries(data).map(([k, v]) => [
  //     (this.columnMapping.toCamel as Record<string, string>)[k] || k,
  //     v
  //   ])
  // ) as unknown as Event;
        }

           return  true
    } catch (error) {
        console.log("catch");
        return false
    }

}

// ייצוא הפונקציה כדי שניתן יהיה להשתמש בה בקבצים אחרים
export { addPersonToEvent };
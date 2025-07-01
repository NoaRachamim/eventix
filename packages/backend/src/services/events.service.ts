import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';

const tableName = 'events';
const { toCamel, toSnake } = columnMappings.events;

export class EventService {
  public async getAllEvents(page = 1, limit = 5): Promise<{
    data: Event[];
    totalItems: number;
    totalPages: number;
  }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from(tableName)
      .select('*', { count: 'exact' })
      .order('datetime', { ascending: true })
      .range(from, to);

    if (error) throw new Error(error.message);

    const mapped = (data || []).map(row => mapKeys<Event>(row, toCamel));
    const totalItems = count || 0;
    const totalPages = Math.ceil(totalItems / limit);

    return { data: mapped, totalItems, totalPages };
  }

  public async getEventById(id: string): Promise<Event | null> {
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }

    return data ? mapKeys<Event>(data, toCamel) : null;
  }

  public async createEvent(event: Omit<Event, 'id'>): Promise<Event> {
    const snakeCaseEvent = mapKeys(event, toSnake);

    const { data, error } = await supabase
      .from(tableName)
      .insert([snakeCaseEvent])
      .select()
      .single();

    if (error || !data) throw new Error(error?.message || 'Failed to create event');

    return mapKeys<Event>(data, toCamel);
  }

  
  public async getParticipantOfEvent(id: string): Promise<Object[]> {
    const { data: userEvents, error } = await supabase
      .from('user_events')
      .select('user_id')
      .eq('event_id', id);

    if (error) throw new Error(error.message);
    if (!userEvents || userEvents.length === 0) return [];

    const userIds = userEvents.map(ue => ue.user_id);

    const { data: users, error: userError } = await supabase
      .from('users')
      .select('id, name')
      .in('id', userIds);

    if (userError) throw new Error(userError.message);

    const { data: Userrequirements, error: reqUserError } = await supabase
      .from('user_dietary_restriction')
      .select('user_id, dietary_restrictionId')
      .in('user_id', userIds);

    if (reqUserError) throw new Error(reqUserError.message);

    const UserrequirementsId = Userrequirements.map(ue => ue.dietary_restrictionId);

    const { data: requirement, error: reqError } = await supabase
      .from('dietary_restriction')
      .select('id,name, description')
      .in('id', UserrequirementsId);

    if (reqError) throw new Error(reqError.message);

    const result = users.map(user => {
      const userRequirement = Userrequirements.filter(ur => ur.user_id === user.id);

      const requirementDetails = userRequirement.map(ur => {
        const req = requirement.find(r => r.id === ur.dietary_restrictionId);
        return {
          requirementName: req?.name || 'אין דרישה',
          requirementDescription: req?.description || 'אין תיאור של דרישה',
        };
      });

      return {
        userId: user.id,
        userName: user.name,
        requirements: requirementDetails
      };
    });

    return result;
  }

  public async updateEvent(id: string, updatedFields: Partial<Event>): Promise<Event> {
    const snakeFields = mapKeys(updatedFields, toSnake);

    const { data, error } = await supabase
      .from(tableName)
      .update(snakeFields)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) throw new Error(error?.message || 'Failed to update event');

    return mapKeys<Event>(data, toCamel);
  }

}

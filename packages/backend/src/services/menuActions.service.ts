import { MenuAction } from '@eventix/shared';
import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
const tableName = 'menuaction';
const { toCamel, toSnake } = columnMappings.menuActions;
export async function getAllMenuActions(): Promise<MenuAction[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('timestamp', { ascending: true });
  if (error) {
    throw new Error(error.message);
  }
  if (!data) return [];
  return data.map(row => mapKeys<MenuAction>(row, toCamel));
}
export async function getMenuActionById(id: string): Promise<MenuAction | null> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('id', id)
    .single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  if (!data) return null;
  return mapKeys<MenuAction>(data, toCamel);
}
export async function createMenuAction(menuAction: Omit<MenuAction, 'id'>): Promise<MenuAction> {
  const snakeCaseMenuAction = mapKeys(menuAction, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .insert([snakeCaseMenuAction])
    .select()
    .single();
  if (error) {
    throw new Error(error.message);
  }
  if (!data) throw new Error('Failed to create menu action');
  return mapKeys<MenuAction>(data, toCamel);
}
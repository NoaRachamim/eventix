import { getRequest } from './apiServices'; 
import { ShabbatDataForFrontend } from '@eventix/shared';

export const getShabbatList = async (
    userId: string, 
    offset: number = 4, // ערך ברירת מחדל
    limit: number = 0 // ערך ברירת מחדל
): Promise<ShabbatDataForFrontend[]> => {
    return await getRequest<ShabbatDataForFrontend[]>(`/shabbat?limit=${limit}&offset=${offset}&userId=${userId}`);
};


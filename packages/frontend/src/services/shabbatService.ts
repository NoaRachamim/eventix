import { deleteRequest, getRequest, putRequest, postRequest} from './apiServices';
import { ShabbatDataForFrontend } from '@eventix/shared';

// פונקציה שמביאה את הנתונים
export const getShabbatList = async (): Promise<ShabbatDataForFrontend[]> => {
  return await getRequest<ShabbatDataForFrontend[]>('/shabbat?limit=4&offset=0');
};
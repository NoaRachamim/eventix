import { getRequest } from './apiServices';
import { Location } from '@eventix/shared/src'; // או הנתיב המתאים אצלך

export const getLocationsByUserId = async (): Promise<Location[]> => {
  return await getRequest<Location[]>(`/locations`);
};

import { SharedLocationConnection } from '@eventix/shared/src';
import {  deleteRequest, getRequest } from './apiServices';
import { ShabbatDataForFrontend } from '@eventix/shared';

// פונקציה שמביאה את הנתונים
export const getShabbatList = async (): Promise<ShabbatDataForFrontend[]> => {
  return await getRequest<ShabbatDataForFrontend[]>('/shabbat?limit=4&offset=0');
};
export const getLocationShares = async (): Promise<SharedLocationConnection[]> => {
  return await getRequest<SharedLocationConnection[]>('/location-shares');
};

// מוחק חיבור מסויים לפי account_b_id
export const deleteLocationShare = async (accountBId: string): Promise<void> => {
  await deleteRequest(`/shabbat/location-shares/${accountBId}`);
};


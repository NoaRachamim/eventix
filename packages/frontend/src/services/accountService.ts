import { deleteRequest, getRequest, putRequest, postRequest } from './apiServices';
import { UsersInAccountResponse, LocationsInAccountResponse, AccountLocation } from '@eventix/shared'
import { Location } from '@eventix/shared/src'; // או הנתיב המתאים אצלך

interface AddLocationResponse {
  success: boolean;
  error?: string;
}


const accountService = {

  getUsersInMyAccount: async (): Promise<UsersInAccountResponse> => {
    const response = await getRequest<UsersInAccountResponse>('/accounts/my-account/users');
    if (response.success && response.data) {
      console.log("from getUsersInMyAccount: ", response.data)
      return response;
    }
    throw new Error(response.error || 'Failed to fetch my accounts users');
  },
  getLocationsInMyAccount: async (): Promise<LocationsInAccountResponse> => {
    const response = await getRequest<LocationsInAccountResponse>('/accounts/my-account/locations');
    if (response.success && response.data) {
      console.log("from getLocationsInMyAccount: ", response.data)
      return response;
    }
    throw new Error(response.error || 'Failed to fetch my accounts users');
  },

  addLocation: async (location: AccountLocation): Promise<AddLocationResponse> => {
    const response = await postRequest<AddLocationResponse>('/accounts/my-account/locations', location);

    if (response.success) {
      return { success: true };
    }
    throw new Error(response.error || 'Failed to add location');
  },

  updateLocation: async (location: AccountLocation): Promise<AddLocationResponse> => {
    const response = await putRequest<AddLocationResponse>(`/accounts/my-account/locations/${location.id}`, location);

    if (response.success) {
      return { success: true };
    }
    throw new Error(response.error || 'Failed to update location');
  },
 

}

export const {
  getUsersInMyAccount,
  getLocationsInMyAccount,
  addLocation,
  updateLocation,
  
} = accountService;

export default accountService;


export const getLocationsByUserId = async (): Promise<Location[]> => {
  return await getRequest<Location[]>(`/locations`);
};

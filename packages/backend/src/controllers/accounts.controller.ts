import { Request, Response } from 'express';
import {  getAccountIdByUserId,getUsersByAccountId,getAccountNameByAccountId, getLocationsByAccountId,addLocationToAccount,updateLocationInAccount} from '../services/accounts.service';

interface AuthenticatedRequest extends Request {
    user?: {
      userId: string;
      email?: string;
    };
  }


export const accountsController = {
    getUsersInMyAccount : async (req: AuthenticatedRequest, res: Response) => {
      try {
      const userId = req.user?.userId;
      console.log("from controller userId", userId)

      if (!userId) throw new Error('No user detected');
        
      const accountId = await getAccountIdByUserId(userId);
      const accountName =await getAccountNameByAccountId(accountId);
      console.log("from controller accountId", accountId)
      const users = await getUsersByAccountId(accountId);
        
      res.json({
        success: true,
        data: users,
        accountName:accountName
      });
      } 
      catch (error: any) {
        res.json({
          success: false,
          error: error.message,
          data: []
        });
      }
    
    },

    getLocationsInMyAccount: async (req: AuthenticatedRequest, res: Response) => {
      try {
      const userId = req.user?.userId;
      console.log("from controller userId", userId)

      if (!userId) throw new Error('No user detected');
        
      const accountId = await getAccountIdByUserId(userId);
      console.log("from controller accountId", accountId)
      const locations = await getLocationsByAccountId(accountId);
        
      res.json({
        success: true,
        data: locations,
      });
      } 
      catch (error: any) {
        res.json({
          success: false,
          error: error.message,
          data: []
        });
      }
    
    },

    addLocationToMyAccount: async (req: AuthenticatedRequest, res: Response) => {
      try {
        const userId = req.user?.userId;
        if (!userId) throw new Error('No user detected');
    
        const accountId = await getAccountIdByUserId(userId);
    
        const location = req.body as {
          name: string;
          address: string;
          locationType: 'home' | 'inlaws' | 'parents' | 'friends' | 'other';
        };
    
        if (
          typeof location.name !== 'string' || location.name.trim() === '' ||
          typeof location.address !== 'string' || location.address.trim() === '' ||
          typeof location.locationType !== 'string' ||
          !['home', 'inlaws', 'parents', 'friends', 'other'].includes(location.locationType)
        ) {
          throw new Error('Invalid or missing location data');
        }
        
    
        const newLocation = await addLocationToAccount(accountId, location);
    
        res.json({
          success: true,
          message: 'Location added successfully',
          locationId: newLocation.id,
        });
      } catch (error: any) {
        res.json({
          success: false,
          error: error.message,
        });
      }
    },

    updateLocationInMyAccount: async (req: AuthenticatedRequest, res: Response) => {
      try {
        const userId = req.user?.userId;
        if (!userId) throw new Error('No user detected');

        const locationId = req.params.id;
        if (!locationId) throw new Error('Missing location id in params');

    
        const location = req.body as {
          name: string;
          address: string;
          locationType: 'home' | 'inlaws' | 'parents' | 'friends' | 'other';
        };
    
        if (
          typeof location.name !== 'string' || location.name.trim() === '' ||
          typeof location.address !== 'string' || location.address.trim() === '' ||
          typeof location.locationType !== 'string' ||
          !['home', 'inlaws', 'parents', 'friends', 'other'].includes(location.locationType)
        ) {
          throw new Error('Invalid or missing location data');
        }
        
    
        const locationToUpdate = { id: locationId, ...location };

        const updatedLocation = await updateLocationInAccount(locationToUpdate);
    
        res.json({
          success: true,
          message: 'Location updated successfully',
          locationId: updatedLocation.id,
        });
      } catch (error: any) {
        res.json({
          success: false,
          error: error.message,
        });
      }
    },
    
    
  
  }
import { Request,Response } from "express";
import { accountsService } from "../services/accounts.service";

export const accountController={

    getLocationsByUserId:async (req:Request,res:Response)=>{
        try{
            const user_id=req.params.user_id;
            if(!user_id)
                return res.status(404).json({ message: 'Missing user_id' });
            const locations=await accountsService.getLocationsByUserId(user_id);
            return res.status(200).json(locations);
        }catch(error){
            console.error('error in controller',error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message })
        }
    }

}
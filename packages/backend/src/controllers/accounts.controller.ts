import { Request,Response } from "express";
import { accountsService } from "../services/accounts.service";

export const accountController={

    getLocationsByAccountId:async (req:Request,res:Response)=>{
        try{
            const account_id=req.params.account_id;
            if(!account_id)
                return res.status(404).json({ message: 'Missing account_id' });
            const locations=await accountsService.getLocationsByAccountId(account_id);
            return res.status(200).json(locations);
        }catch(error){
            console.error('error in controller',error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message })
        }
    }

}
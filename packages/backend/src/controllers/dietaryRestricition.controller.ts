import { Request, Response } from "express";
import {getAllDietaryRestrictions} from "../services/dietaryRestriction.service";

export const dietaryRestrictionController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const restrictions = await getAllDietaryRestrictions();
      res.json(restrictions); // מחזיר [{ id: 1, name: "טבעוני" }, ...]
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dietary restrictions" });
    }
  },
};

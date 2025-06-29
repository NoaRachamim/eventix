import express from 'express';
import { getAllDietaryRestrictions } from '../services/dietaryRestriction.service';

const router = express.Router();

// GET /api/dietary-restrictions
router.get('/', async (req, res) => {
  try {
    const restrictions = await getAllDietaryRestrictions();
    res.json(restrictions);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to fetch dietary restrictions' });
  }
});

export default router; 
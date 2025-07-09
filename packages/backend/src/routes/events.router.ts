import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const router = Router();


const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);


router.get('/', eventsController.getAllEvents);

router.get('/preview/:id', eventsController.previewEventHtml);

router.get('/:id', eventsController.getEventById);


export default router;

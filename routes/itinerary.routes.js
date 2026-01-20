import express from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { generateItinerary } from '../controllers/itinerary.controller.js';

const router = express.Router();

// Public route for generating itinerary
router.post('/generate', generateItinerary);

export default router;


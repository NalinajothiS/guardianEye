import { Router } from 'express';
import { generateCareJourney, getCareJourneys } from '../controllers/journeyController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/care-journey', authenticateToken, generateCareJourney);
router.get('/care-journey', authenticateToken, getCareJourneys);

export default router;

import { Router } from 'express';
import { getAnalytics } from '../controllers/analyticsController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/analytics', authenticateToken, getAnalytics);

export default router;

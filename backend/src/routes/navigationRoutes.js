import { Router } from 'express';
import { getHospitalNavigationData, calculateRoute } from '../controllers/navigationController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/navigation', authenticateToken, getHospitalNavigationData);
router.post('/navigation/route', authenticateToken, calculateRoute);

export default router;

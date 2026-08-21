import { Router } from 'express';
import { handleSimplify } from '../controllers/simplifyController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/simplify', authenticateToken, handleSimplify);

export default router;

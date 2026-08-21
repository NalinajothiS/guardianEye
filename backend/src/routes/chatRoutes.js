import { Router } from 'express';
import { handleChat, handleVoice } from '../controllers/chatController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/chat', authenticateToken, handleChat);
router.post('/voice', authenticateToken, handleVoice);

export default router;

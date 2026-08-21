import { Router } from 'express';
import {
  getLivePatientQueue,
  getReferralsQueue,
  updateReferralStatus,
  getMissedFollowUps,
  triggerRecall,
  getAuditLogs
} from '../controllers/operationsController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/operations/patients', authenticateToken, getLivePatientQueue);
router.get('/operations/referrals', authenticateToken, getReferralsQueue);
router.put('/operations/referrals/:id/status', authenticateToken, updateReferralStatus);
router.get('/operations/missed-followups', authenticateToken, getMissedFollowUps);
router.post('/operations/trigger-recall', authenticateToken, triggerRecall);
router.get('/operations/audit-logs', authenticateToken, getAuditLogs);

export default router;

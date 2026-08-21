import { Router } from 'express';
import {
  getFHIRPatient,
  getFHIRAppointment,
  getFHIRObservation,
  getFHIRReferral,
  getFHIRBundle
} from '../controllers/fhirController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/fhir/patient/:id', authenticateToken, getFHIRPatient);
router.get('/fhir/appointment/:id', authenticateToken, getFHIRAppointment);
router.get('/fhir/observation/:id', authenticateToken, getFHIRObservation);
router.get('/fhir/referral/:id', authenticateToken, getFHIRReferral);
router.get('/fhir/bundle', authenticateToken, getFHIRBundle);

export default router;

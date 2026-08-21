import { db } from '../database/inMemoryStore.js';

export const getLivePatientQueue = async (req, res, next) => {
  try {
    const appointments = db.getAppointments();
    res.json({
      success: true,
      data: appointments
    });
  } catch (err) {
    next(err);
  }
};

export const getReferralsQueue = async (req, res, next) => {
  try {
    const referrals = db.getReferrals();
    res.json({
      success: true,
      data: referrals
    });
  } catch (err) {
    next(err);
  }
};

export const updateReferralStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = db.updateReferralStatus(id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Referral not found' });
    }

    res.json({
      success: true,
      data: updated
    });
  } catch (err) {
    next(err);
  }
};

export const getMissedFollowUps = async (req, res, next) => {
  try {
    const missed = [
      {
        id: 'mf-01',
        patientName: 'Karthik Subramanian',
        phone: '+91-9840299881',
        department: 'Cardiology (Room 214)',
        lastVisitDate: '2026-08-01',
        overdueDays: 20,
        clinicalReason: 'Post-Stent Implantation 2-Week Follow-up',
        urgency: 'HIGH',
        status: 'PENDING_RECALL'
      },
      {
        id: 'mf-02',
        patientName: 'Ananya Sharma',
        phone: '+91-9811455223',
        department: 'Neurology (Room 305)',
        lastVisitDate: '2026-08-05',
        overdueDays: 16,
        clinicalReason: 'EEG Rhythm Evaluation Follow-Up',
        urgency: 'MODERATE',
        status: 'PENDING_RECALL'
      },
      {
        id: 'mf-03',
        patientName: 'Suresh Reddy',
        phone: '+91-9440112233',
        department: 'Nephrology (Room 228)',
        lastVisitDate: '2026-08-10',
        overdueDays: 11,
        clinicalReason: 'Renal Function & Electrolyte Review',
        urgency: 'HIGH',
        status: 'PENDING_RECALL'
      }
    ];

    res.json({
      success: true,
      data: missed
    });
  } catch (err) {
    next(err);
  }
};

export const triggerRecall = async (req, res, next) => {
  try {
    const { patientName, phone, method = 'SMS_VOICE' } = req.body;

    res.json({
      success: true,
      message: `Automated ${method} recall message dispatched to ${patientName} (${phone}).`,
      dispatchedAt: new Date().toISOString()
    });
  } catch (err) {
    next(err);
  }
};

export const getAuditLogs = async (req, res, next) => {
  try {
    const logs = db.getAuditLogs(100);
    res.json({
      success: true,
      data: logs
    });
  } catch (err) {
    next(err);
  }
};

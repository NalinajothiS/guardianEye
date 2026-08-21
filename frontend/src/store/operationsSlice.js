import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  patientQueue: [
    {
      id: 'apt-001',
      patientName: 'Harini Sundararaman',
      department: 'Cardiology (Room 214)',
      doctorName: 'Dr. Sarah Jenkins',
      status: 'CHECKED_IN',
      waitTime: 12,
      scheduledTime: '09:30 AM',
      language: 'ta',
      accessibility: 'STANDARD'
    },
    {
      id: 'apt-002',
      patientName: 'Rajesh Kumar Verma',
      department: 'Radiology (Room G-102)',
      doctorName: 'Dr. Elena Rostova',
      status: 'SCHEDULED',
      waitTime: 20,
      scheduledTime: '10:15 AM',
      language: 'hi',
      accessibility: 'WHEELCHAIR'
    },
    {
      id: 'apt-003',
      patientName: 'Venkat Rao Naidu',
      department: 'Orthopedics (Room 118)',
      doctorName: 'Dr. Rajeshwar Sharma',
      status: 'IN_CONSULTATION',
      waitTime: 0,
      scheduledTime: '09:00 AM',
      language: 'te',
      accessibility: 'ELDERLY'
    },
    {
      id: 'apt-004',
      patientName: 'Priya Narayanan',
      department: 'Pathology Lab (Room 108)',
      doctorName: 'Dr. Ramesh Patel',
      status: 'DIAGNOSTICS',
      waitTime: 5,
      scheduledTime: '09:45 AM',
      language: 'ta',
      accessibility: 'STANDARD'
    }
  ],
  referrals: [
    {
      id: 'ref-001',
      patientName: 'Harini Sundararaman',
      fromClinic: 'Adyar Primary Care Center',
      toDepartment: 'Cardiology (Room 214)',
      priority: 'URGENT',
      status: 'ACCEPTED',
      notes: 'Episodic palpitations, systolic BP 142. Fast-track ECG.'
    },
    {
      id: 'ref-002',
      patientName: 'Rajesh Kumar Verma',
      fromClinic: 'Apollo City Clinic, South',
      toDepartment: 'Orthopedics (Room 118)',
      priority: 'ROUTINE',
      status: 'PENDING',
      notes: 'Bilateral knee osteoarthritic degradation evaluation.'
    },
    {
      id: 'ref-003',
      patientName: 'Venkat Rao Naidu',
      fromClinic: 'Secunderabad Geriatric Clinic',
      toDepartment: 'Nephrology (Room 228)',
      priority: 'URGENT',
      status: 'PENDING',
      notes: 'Elevated serum creatinine 2.1 mg/dL, stage 3 CKD.'
    }
  ],
  missedFollowUps: [
    {
      id: 'mf-01',
      patientName: 'Karthik Subramanian',
      phone: '+91-9840299881',
      department: 'Cardiology (Room 214)',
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
      overdueDays: 11,
      clinicalReason: 'Renal Function & Electrolyte Review',
      urgency: 'HIGH',
      status: 'PENDING_RECALL'
    }
  ],
  analytics: {
    totalPatientsToday: 148,
    activeNavigationRequests: 34,
    pendingReferralsCount: 2,
    missedFollowUpsCount: 3,
    avgJourneyTime: 52
  }
};

const operationsSlice = createSlice({
  name: 'operations',
  initialState,
  reducers: {
    updateReferralStatus: (state, action) => {
      const { id, status } = action.payload;
      const ref = state.referrals.find((r) => r.id === id);
      if (ref) ref.status = status;
    },
    markRecallTriggered: (state, action) => {
      const { id } = action.payload;
      const item = state.missedFollowUps.find((m) => m.id === id);
      if (item) item.status = 'RECALL_DISPATCHED';
    }
  }
});

export const { updateReferralStatus, markRecallTriggered } = operationsSlice.actions;
export default operationsSlice.reducer;

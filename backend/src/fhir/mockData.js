import {
  createFHIRPatient,
  createFHIRAppointment,
  createFHIRObservation,
  createFHIRReferralRequest
} from './schemas.js';

export const mockFHIRPatients = [
  createFHIRPatient({
    id: 'p-101',
    mrn: 'MRN-784920',
    name: 'Harini Sundararaman',
    gender: 'female',
    birthDate: '1996-05-20',
    phone: '+91-9840123456',
    language: 'ta',
    accessibilityMode: 'STANDARD'
  }),
  createFHIRPatient({
    id: 'p-102',
    mrn: 'MRN-451290',
    name: 'Rajesh Kumar Verma',
    gender: 'male',
    birthDate: '1962-11-14',
    phone: '+91-9811234567',
    language: 'hi',
    accessibilityMode: 'WHEELCHAIR'
  }),
  createFHIRPatient({
    id: 'p-103',
    mrn: 'MRN-339812',
    name: 'Venkat Rao Naidu',
    gender: 'male',
    birthDate: '1954-08-02',
    phone: '+91-9440345678',
    language: 'te',
    accessibilityMode: 'ELDERLY'
  }),
  createFHIRPatient({
    id: 'p-104',
    mrn: 'MRN-882104',
    name: 'Aisha Emily Chen',
    gender: 'female',
    birthDate: '1991-03-27',
    phone: '+1-415-555-0199',
    language: 'en',
    accessibilityMode: 'BLIND'
  })
];

export const mockFHIRPractitioners = [
  {
    resourceType: 'Practitioner',
    id: 'doc-card-01',
    name: [{ text: 'Dr. Sarah Jenkins, MD, FACC', family: 'Jenkins', given: ['Sarah'] }],
    qualification: [{ code: { text: 'Cardiologist & Electrophysiologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-2140' }]
  },
  {
    resourceType: 'Practitioner',
    id: 'doc-path-02',
    name: [{ text: 'Dr. Ramesh Patel, MD', family: 'Patel', given: ['Ramesh'] }],
    qualification: [{ code: { text: 'Chief Pathologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-1080' }]
  },
  {
    resourceType: 'Practitioner',
    id: 'doc-rad-03',
    name: [{ text: 'Dr. Elena Rostova, MD', family: 'Rostova', given: ['Elena'] }],
    qualification: [{ code: { text: 'Radiologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-1020' }]
  }
];

export const mockFHIRAppointments = [
  createFHIRAppointment({
    id: 'apt-501',
    patientId: 'p-101',
    patientName: 'Harini Sundararaman',
    practitionerId: 'doc-card-01',
    practitionerName: 'Dr. Sarah Jenkins, MD',
    departmentCode: 'CARD',
    departmentName: 'Cardiology & Cardiac Care',
    start: new Date(Date.now() + 1800000).toISOString(),
    end: new Date(Date.now() + 3600000).toISOString(),
    status: 'booked',
    description: 'Cardiac Evaluation & Palpitation Follow-up'
  }),
  createFHIRAppointment({
    id: 'apt-502',
    patientId: 'p-102',
    patientName: 'Rajesh Kumar Verma',
    practitionerId: 'doc-rad-03',
    practitionerName: 'Dr. Elena Rostova, MD',
    departmentCode: 'RAD',
    departmentName: 'Radiology & Advanced Diagnostic Imaging',
    start: new Date(Date.now() + 7200000).toISOString(),
    end: new Date(Date.now() + 9000000).toISOString(),
    status: 'booked',
    description: 'Lumbar Spine MRI with Contrast'
  })
];

export const mockFHIRObservations = [
  createFHIRObservation({
    id: 'obs-901',
    patientId: 'p-101',
    code: '8480-6',
    display: 'Systolic Blood Pressure',
    value: 142,
    unit: 'mmHg',
    interpretation: 'High'
  }),
  createFHIRObservation({
    id: 'obs-902',
    patientId: 'p-101',
    code: '8462-4',
    display: 'Diastolic Blood Pressure',
    value: 92,
    unit: 'mmHg',
    interpretation: 'High'
  }),
  createFHIRObservation({
    id: 'obs-903',
    patientId: 'p-101',
    code: '8867-4',
    display: 'Heart Rate',
    value: 78,
    unit: 'bpm',
    interpretation: 'Normal'
  }),
  createFHIRObservation({
    id: 'obs-904',
    patientId: 'p-101',
    code: '1558-6',
    display: 'Fasting Blood Glucose',
    value: 104,
    unit: 'mg/dL',
    interpretation: 'Normal'
  })
];

export const mockFHIRReferrals = [
  createFHIRReferralRequest({
    id: 'ref-701',
    patientId: 'p-101',
    patientName: 'Harini Sundararaman',
    requesterName: 'Adyar Community Primary Health Center',
    targetDepartment: 'Cardiology Department (Room 214)',
    priority: 'urgent',
    reasonCode: 'CARDIAC_ARRHYTHMIA',
    reasonText: 'Patient presents with episodic palpitations and elevated systolic BP. Recommend 12-lead ECG and Echo.'
  }),
  createFHIRReferralRequest({
    id: 'ref-702',
    patientId: 'p-102',
    patientName: 'Rajesh Kumar Verma',
    requesterName: 'Apollo City Clinic, South Sector',
    targetDepartment: 'Orthopedics & Joint Care (Room 118)',
    priority: 'routine',
    reasonCode: 'OSTEOARTHRITIS_KNEE',
    reasonText: 'Bilateral knee joint pain with reduced mobility for evaluation of intra-articular therapy.'
  }),
  createFHIRReferralRequest({
    id: 'ref-703',
    patientId: 'p-103',
    patientName: 'Venkat Rao Naidu',
    requesterName: 'Secunderabad Geriatric Clinic',
    targetDepartment: 'Nephrology & Renal Care (Room 228)',
    priority: 'urgent',
    reasonCode: 'ELEVATED_CREATININE',
    reasonText: 'Serum creatinine 2.1 mg/dL, stage 3 CKD review required.'
  })
];

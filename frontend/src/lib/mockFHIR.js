export const mockFHIRPatients = [
  {
    resourceType: 'Patient',
    id: 'p-101',
    meta: { versionId: '1', lastUpdated: new Date().toISOString() },
    identifier: [{ system: 'http://guardianeye.health/patients', value: 'MRN-784920' }],
    active: true,
    name: [{ text: 'Harini Sundararaman', family: 'Sundararaman', given: ['Harini'] }],
    telecom: [{ system: 'phone', value: '+91-9840123456' }],
    gender: 'female',
    birthDate: '1996-05-20',
    communication: [{ language: { coding: [{ code: 'ta', display: 'Tamil' }] }, preferred: true }]
  },
  {
    resourceType: 'Patient',
    id: 'p-102',
    meta: { versionId: '1', lastUpdated: new Date().toISOString() },
    identifier: [{ system: 'http://guardianeye.health/patients', value: 'MRN-451290' }],
    active: true,
    name: [{ text: 'Rajesh Kumar Verma', family: 'Verma', given: ['Rajesh'] }],
    telecom: [{ system: 'phone', value: '+91-9811234567' }],
    gender: 'male',
    birthDate: '1962-11-14',
    communication: [{ language: { coding: [{ code: 'hi', display: 'Hindi' }] }, preferred: true }]
  },
  {
    resourceType: 'Patient',
    id: 'p-103',
    meta: { versionId: '1', lastUpdated: new Date().toISOString() },
    identifier: [{ system: 'http://guardianeye.health/patients', value: 'MRN-339812' }],
    active: true,
    name: [{ text: 'Venkat Rao Naidu', family: 'Naidu', given: ['Venkat'] }],
    telecom: [{ system: 'phone', value: '+91-9440345678' }],
    gender: 'male',
    birthDate: '1954-08-02',
    communication: [{ language: { coding: [{ code: 'te', display: 'Telugu' }] }, preferred: true }]
  }
];

export const mockFHIRAppointments = [
  {
    resourceType: 'Appointment',
    id: 'apt-501',
    status: 'booked',
    serviceCategory: [{ coding: [{ code: 'CARD', display: 'Cardiology & Cardiac Care' }] }],
    description: 'Cardiac Evaluation & Palpitation Follow-up',
    start: new Date(Date.now() + 1800000).toISOString(),
    end: new Date(Date.now() + 3600000).toISOString(),
    participant: [
      { actor: { reference: 'Patient/p-101', display: 'Harini Sundararaman' }, status: 'accepted' },
      { actor: { reference: 'Practitioner/doc-card-01', display: 'Dr. Sarah Jenkins, MD' }, status: 'accepted' }
    ]
  },
  {
    resourceType: 'Appointment',
    id: 'apt-502',
    status: 'booked',
    serviceCategory: [{ coding: [{ code: 'RAD', display: 'Radiology & Imaging' }] }],
    description: 'Lumbar Spine MRI with Contrast',
    start: new Date(Date.now() + 7200000).toISOString(),
    end: new Date(Date.now() + 9000000).toISOString(),
    participant: [
      { actor: { reference: 'Patient/p-102', display: 'Rajesh Kumar Verma' }, status: 'accepted' },
      { actor: { reference: 'Practitioner/doc-rad-03', display: 'Dr. Elena Rostova, MD' }, status: 'accepted' }
    ]
  }
];

export const mockFHIRObservations = [
  {
    resourceType: 'Observation',
    id: 'obs-901',
    status: 'final',
    code: { text: 'Systolic Blood Pressure' },
    subject: { reference: 'Patient/p-101' },
    effectiveDateTime: new Date().toISOString(),
    valueQuantity: { value: 142, unit: 'mmHg' },
    interpretation: [{ coding: [{ code: 'H', display: 'High' }] }]
  },
  {
    resourceType: 'Observation',
    id: 'obs-902',
    status: 'final',
    code: { text: 'Diastolic Blood Pressure' },
    subject: { reference: 'Patient/p-101' },
    effectiveDateTime: new Date().toISOString(),
    valueQuantity: { value: 92, unit: 'mmHg' },
    interpretation: [{ coding: [{ code: 'H', display: 'High' }] }]
  },
  {
    resourceType: 'Observation',
    id: 'obs-903',
    status: 'final',
    code: { text: 'Heart Rate' },
    subject: { reference: 'Patient/p-101' },
    effectiveDateTime: new Date().toISOString(),
    valueQuantity: { value: 78, unit: 'bpm' },
    interpretation: [{ coding: [{ code: 'N', display: 'Normal' }] }]
  }
];

export const mockFHIRReferrals = [
  {
    resourceType: 'ServiceRequest',
    id: 'ref-701',
    status: 'active',
    intent: 'order',
    priority: 'urgent',
    code: { text: 'Referral for Cardiac Evaluation and ECG' },
    subject: { reference: 'Patient/p-101', display: 'Harini Sundararaman' },
    requester: { display: 'Adyar Community Primary Health Center' },
    performer: [{ display: 'Cardiology Department (Room 214)' }],
    authoredOn: new Date().toISOString()
  },
  {
    resourceType: 'ServiceRequest',
    id: 'ref-702',
    status: 'active',
    intent: 'order',
    priority: 'routine',
    code: { text: 'Bilateral Knee Joint Degradation Review' },
    subject: { reference: 'Patient/p-102', display: 'Rajesh Kumar Verma' },
    requester: { display: 'Apollo City Clinic, South' },
    performer: [{ display: 'Orthopedics & Joint Care (Room 118)' }],
    authoredOn: new Date().toISOString()
  }
];

export const mockFHIRPractitioners = [
  {
    resourceType: 'Practitioner',
    id: 'doc-card-01',
    name: [{ text: 'Dr. Sarah Jenkins, MD, FACC' }],
    qualification: [{ code: { text: 'Cardiologist & Electrophysiologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-2140' }]
  },
  {
    resourceType: 'Practitioner',
    id: 'doc-path-02',
    name: [{ text: 'Dr. Ramesh Patel, MD' }],
    qualification: [{ code: { text: 'Chief Pathologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-1080' }]
  },
  {
    resourceType: 'Practitioner',
    id: 'doc-rad-03',
    name: [{ text: 'Dr. Elena Rostova, MD' }],
    qualification: [{ code: { text: 'Radiologist' } }],
    telecom: [{ system: 'phone', value: 'Ext-1020' }]
  }
];

import bcrypt from 'bcryptjs';
import { mockFHIRPatients, mockFHIRAppointments, mockFHIRReferrals, mockFHIRObservations } from '../fhir/mockData.js';

class InMemoryStore {
  constructor() {
    this.users = [];
    this.patientProfiles = [];
    this.departments = [];
    this.doctors = [];
    this.appointments = [];
    this.careJourneys = [];
    this.referrals = [];
    this.auditLogs = [];
    this.navigationLogs = [];
    this.seed();
  }

  seed() {
    const salt = bcrypt.genSaltSync(10);
    const defaultPasswordHash = bcrypt.hashSync('guardian123', salt);

    // Seed Users
    this.users = [
      {
        id: 'u-patient-01',
        email: 'patient@guardianeye.health',
        passwordHash: defaultPasswordHash,
        name: 'Harini Sundararaman',
        role: 'PATIENT',
        phoneNumber: '+91-9840123456',
        preferredLanguage: 'ta',
        createdAt: new Date().toISOString()
      },
      {
        id: 'u-admin-01',
        email: 'admin@guardianeye.health',
        passwordHash: defaultPasswordHash,
        name: 'Dr. Alistair Sterling (Chief Medical Officer)',
        role: 'HOSPITAL_ADMIN',
        phoneNumber: '+91-9884099999',
        preferredLanguage: 'en',
        createdAt: new Date().toISOString()
      },
      {
        id: 'u-clinic-01',
        email: 'clinic@guardianeye.health',
        passwordHash: defaultPasswordHash,
        name: 'Adyar Primary Care Center Staff',
        role: 'CLINIC_STAFF',
        phoneNumber: '+91-44-24901122',
        preferredLanguage: 'ta',
        createdAt: new Date().toISOString()
      }
    ];

    // Seed Patient Profiles
    this.patientProfiles = [
      {
        id: 'prof-101',
        userId: 'u-patient-01',
        fhirId: 'p-101',
        name: 'Harini Sundararaman',
        dateOfBirth: '1996-05-20',
        gender: 'female',
        accessibilityMode: 'STANDARD',
        emergencyContact: '+91-9840998877 (Father)',
        medicalRecordNumber: 'MRN-784920'
      },
      {
        id: 'prof-102',
        userId: 'u-patient-02',
        fhirId: 'p-102',
        name: 'Rajesh Kumar Verma',
        dateOfBirth: '1962-11-14',
        gender: 'male',
        accessibilityMode: 'WHEELCHAIR',
        emergencyContact: '+91-9811998877',
        medicalRecordNumber: 'MRN-451290'
      },
      {
        id: 'prof-103',
        userId: 'u-patient-03',
        fhirId: 'p-103',
        name: 'Venkat Rao Naidu',
        dateOfBirth: '1954-08-02',
        gender: 'male',
        accessibilityMode: 'ELDERLY',
        emergencyContact: '+91-9440998877',
        medicalRecordNumber: 'MRN-339812'
      }
    ];

    // Seed Departments
    this.departments = [
      {
        id: 'd-card',
        code: 'CARD',
        name: 'Cardiology & Cardiac Care',
        floor: 2,
        roomNumber: '214',
        buildingWing: 'North Wing',
        isWheelchairAccessible: true,
        currentWaitMinutes: 18,
        headDoctor: 'Dr. Sarah Jenkins, MD, FACC',
        operatingHours: '08:00 AM - 07:00 PM'
      },
      {
        id: 'd-lab',
        code: 'LAB',
        name: 'Central Pathology & Blood Lab',
        floor: 1,
        roomNumber: '108',
        buildingWing: 'Central Diagnostic Tower',
        isWheelchairAccessible: true,
        currentWaitMinutes: 8,
        headDoctor: 'Dr. Ramesh Patel, MD',
        operatingHours: '06:30 AM - 08:30 PM'
      },
      {
        id: 'd-rad',
        code: 'RAD',
        name: 'Radiology & Imaging',
        floor: 0,
        roomNumber: 'G-102',
        buildingWing: 'Central Diagnostic Tower',
        isWheelchairAccessible: true,
        currentWaitMinutes: 22,
        headDoctor: 'Dr. Elena Rostova, MD',
        operatingHours: '24/7'
      },
      {
        id: 'd-orth',
        code: 'ORTH',
        name: 'Orthopedics & Joint Care',
        floor: 1,
        roomNumber: '118',
        buildingWing: 'South Wing',
        isWheelchairAccessible: true,
        currentWaitMinutes: 15,
        headDoctor: 'Dr. Rajeshwar Sharma, MS',
        operatingHours: '08:30 AM - 06:00 PM'
      },
      {
        id: 'd-neur',
        code: 'NEUR',
        name: 'Neurology & Brain Sciences',
        floor: 3,
        roomNumber: '305',
        buildingWing: 'North Wing',
        isWheelchairAccessible: true,
        currentWaitMinutes: 25,
        headDoctor: 'Dr. Marcus Thorne, MD',
        operatingHours: '09:00 AM - 05:00 PM'
      },
      {
        id: 'd-pharm',
        code: 'PHARM',
        name: 'Central Pharmacy',
        floor: 0,
        roomNumber: 'G-110',
        buildingWing: 'Main Atrium',
        isWheelchairAccessible: true,
        currentWaitMinutes: 5,
        headDoctor: 'Susan Reed, PharmD',
        operatingHours: '24/7'
      }
    ];

    // Seed Appointments
    this.appointments = [
      {
        id: 'apt-001',
        fhirId: 'apt-501',
        patientId: 'prof-101',
        patientName: 'Harini Sundararaman',
        departmentId: 'd-card',
        departmentCode: 'CARD',
        departmentName: 'Cardiology & Cardiac Care',
        doctorName: 'Dr. Sarah Jenkins, MD',
        roomNumber: '214',
        floor: 2,
        scheduledAt: new Date(Date.now() + 1800000).toISOString(),
        status: 'CHECKED_IN',
        reason: 'Cardiac Evaluation & Palpitation Follow-up',
        estimatedWaitTime: 12
      },
      {
        id: 'apt-002',
        fhirId: 'apt-502',
        patientId: 'prof-102',
        patientName: 'Rajesh Kumar Verma',
        departmentId: 'd-rad',
        departmentCode: 'RAD',
        departmentName: 'Radiology & Imaging',
        doctorName: 'Dr. Elena Rostova, MD',
        roomNumber: 'G-102',
        floor: 0,
        scheduledAt: new Date(Date.now() + 7200000).toISOString(),
        status: 'SCHEDULED',
        reason: 'Lumbar Spine MRI with Contrast',
        estimatedWaitTime: 20
      },
      {
        id: 'apt-003',
        fhirId: 'apt-503',
        patientId: 'prof-103',
        patientName: 'Venkat Rao Naidu',
        departmentId: 'd-orth',
        departmentCode: 'ORTH',
        departmentName: 'Orthopedics & Joint Care',
        doctorName: 'Dr. Rajeshwar Sharma, MS',
        roomNumber: '118',
        floor: 1,
        scheduledAt: new Date(Date.now() - 3600000).toISOString(),
        status: 'IN_CONSULTATION',
        reason: 'Knee Joint Replacement Review',
        estimatedWaitTime: 0
      }
    ];

    // Seed Care Journeys
    this.careJourneys = [
      {
        id: 'cj-101',
        patientId: 'prof-101',
        patientName: 'Harini Sundararaman',
        title: 'Cardiac Evaluation Pathway',
        currentStepIndex: 1,
        status: 'IN_PROGRESS',
        estimatedDurationMinutes: 75,
        steps: [
          {
            stepNumber: 1,
            name: 'Reception & QR Check-In',
            department: 'Main Lobby (Ground Floor)',
            room: 'Desk 3',
            status: 'COMPLETED',
            time: '09:15 AM',
            notes: 'Verified photo ID & health insurance pre-auth.'
          },
          {
            stepNumber: 2,
            name: 'Cardiology Specialist Consultation',
            department: 'Cardiology',
            room: 'Room 214 (Floor 2)',
            status: 'IN_PROGRESS',
            time: '09:30 AM',
            notes: 'Clinical exam with Dr. Sarah Jenkins.'
          },
          {
            stepNumber: 3,
            name: '12-Lead Electrocardiogram (ECG)',
            department: 'Diagnostic Wing',
            room: 'Room 216 (Floor 2)',
            status: 'PENDING',
            time: '10:05 AM',
            notes: 'Resting ECG test to check heart rhythm.'
          },
          {
            stepNumber: 4,
            name: 'Pathology Blood Draw',
            department: 'Central Lab',
            room: 'Room 108 (Floor 1)',
            status: 'PENDING',
            time: '10:30 AM',
            notes: 'Lipid panel, Cardiac Troponin & electrolyte panel.'
          },
          {
            stepNumber: 5,
            name: 'Physician Review & Care Plan',
            department: 'Cardiology',
            room: 'Room 214 (Floor 2)',
            status: 'PENDING',
            time: '11:15 AM',
            notes: 'Review test results and finalize tailored care plan.'
          }
        ]
      }
    ];

    // Seed Referrals
    this.referrals = [
      {
        id: 'ref-001',
        fhirId: 'ref-701',
        patientId: 'prof-101',
        patientName: 'Harini Sundararaman',
        fromClinicName: 'Adyar Primary Health Center',
        departmentCode: 'CARD',
        departmentName: 'Cardiology & Cardiac Care',
        priority: 'URGENT',
        status: 'ACCEPTED',
        clinicalNotes: 'Episodic palpitations and elevated systolic blood pressure. Fast-track ECG required.',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'ref-002',
        fhirId: 'ref-702',
        patientId: 'prof-102',
        patientName: 'Rajesh Kumar Verma',
        fromClinicName: 'Apollo City Clinic, South Sector',
        departmentCode: 'ORTH',
        departmentName: 'Orthopedics & Joint Care',
        priority: 'ROUTINE',
        status: 'PENDING',
        clinicalNotes: 'Severe bilateral osteoarthritis of knees. Requesting surgical review.',
        createdAt: new Date(Date.now() - 43200000).toISOString()
      },
      {
        id: 'ref-003',
        fhirId: 'ref-703',
        patientId: 'prof-103',
        patientName: 'Venkat Rao Naidu',
        fromClinicName: 'Secunderabad Geriatric Clinic',
        departmentCode: 'NEPH',
        departmentName: 'Nephrology & Renal Care',
        priority: 'URGENT',
        status: 'PENDING',
        clinicalNotes: 'Serum creatinine 2.1 mg/dL. Renal consult recommended.',
        createdAt: new Date(Date.now() - 21600000).toISOString()
      }
    ];

    // Seed Audit Logs
    this.auditLogs = [
      {
        id: 'log-001',
        userId: 'u-patient-01',
        action: 'VOICE_NAVIGATION_QUERY',
        resource: 'Cardiology / Room 214',
        ipAddress: '127.0.0.1',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        metadataJson: JSON.stringify({ language: 'ta', intent: 'DEPARTMENT_NAVIGATION', query: 'எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்' }),
        createdAt: new Date(Date.now() - 1200000).toISOString()
      },
      {
        id: 'log-002',
        userId: 'u-admin-01',
        action: 'FHIR_PATIENT_READ',
        resource: 'Patient/p-101',
        ipAddress: '127.0.0.1',
        userAgent: 'GuardianEye Operations Console',
        metadataJson: JSON.stringify({ reason: 'Triage verification' }),
        createdAt: new Date(Date.now() - 900000).toISOString()
      }
    ];
  }

  // User methods
  findUserByEmail(email) {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  findUserById(id) {
    return this.users.find((u) => u.id === id) || null;
  }

  createUser(user) {
    const newUser = {
      id: `u-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...user
    };
    this.users.push(newUser);
    return newUser;
  }

  // Patient Profile methods
  getPatientProfileByUserId(userId) {
    return this.patientProfiles.find((p) => p.userId === userId) || null;
  }

  getPatientProfileByFhirId(fhirId) {
    return this.patientProfiles.find((p) => p.fhirId === fhirId) || null;
  }

  // Department methods
  getDepartments() {
    return this.departments;
  }

  getDepartmentByCode(code) {
    return this.departments.find((d) => d.code === code) || null;
  }

  // Appointment methods
  getAppointments(filter = {}) {
    let list = [...this.appointments];
    if (filter.patientId) list = list.filter((a) => a.patientId === filter.patientId);
    if (filter.status) list = list.filter((a) => a.status === filter.status);
    return list;
  }

  createAppointment(apt) {
    const newApt = {
      id: `apt-${Date.now()}`,
      fhirId: `apt-fhir-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'SCHEDULED',
      ...apt
    };
    this.appointments.unshift(newApt);
    return newApt;
  }

  updateAppointmentStatus(id, status) {
    const apt = this.appointments.find((a) => a.id === id || a.fhirId === id);
    if (apt) {
      apt.status = status;
      apt.updatedAt = new Date().toISOString();
      return apt;
    }
    return null;
  }

  // Care Journey methods
  getCareJourneys(patientId) {
    if (patientId) return this.careJourneys.filter((c) => c.patientId === patientId);
    return this.careJourneys;
  }

  createCareJourney(journey) {
    const newJourney = {
      id: `cj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...journey
    };
    this.careJourneys.unshift(newJourney);
    return newJourney;
  }

  // Referral methods
  getReferrals(filter = {}) {
    let list = [...this.referrals];
    if (filter.status) list = list.filter((r) => r.status === filter.status);
    if (filter.priority) list = list.filter((r) => r.priority === filter.priority);
    return list;
  }

  updateReferralStatus(id, status) {
    const ref = this.referrals.find((r) => r.id === id || r.fhirId === id);
    if (ref) {
      ref.status = status;
      ref.updatedAt = new Date().toISOString();
      return ref;
    }
    return null;
  }

  // Audit Logs
  logAudit({ userId, action, resource, ipAddress, userAgent, metadata }) {
    const log = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: userId || null,
      action,
      resource,
      ipAddress: ipAddress || '127.0.0.1',
      userAgent: userAgent || 'WebClient',
      metadataJson: metadata ? JSON.stringify(metadata) : null,
      createdAt: new Date().toISOString()
    };
    this.auditLogs.unshift(log);
    if (this.auditLogs.length > 200) this.auditLogs.pop();
    return log;
  }

  getAuditLogs(limit = 50) {
    return this.auditLogs.slice(0, limit);
  }

  // Analytics helper
  getAnalyticsData() {
    return {
      totalPatientsToday: 148,
      activeNavigationRequests: 34,
      pendingReferralsCount: this.referrals.filter((r) => r.status === 'PENDING').length,
      missedFollowUpsCount: 7,
      averageJourneyTimeMinutes: 52,
      departmentTraffic: [
        { name: 'Cardiology', count: 42, waitTime: 18, satisfaction: 96 },
        { name: 'Pathology Lab', count: 68, waitTime: 8, satisfaction: 98 },
        { name: 'Radiology (MRI/CT)', count: 35, waitTime: 22, satisfaction: 92 },
        { name: 'Orthopedics', count: 28, waitTime: 15, satisfaction: 94 },
        { name: 'Neurology', count: 19, waitTime: 25, satisfaction: 91 },
        { name: 'Pharmacy', count: 110, waitTime: 5, satisfaction: 99 }
      ],
      hourlyPatientFlow: [
        { hour: '08:00', patients: 14, navigations: 12 },
        { hour: '09:00', patients: 32, navigations: 28 },
        { hour: '10:00', patients: 45, navigations: 41 },
        { hour: '11:00', patients: 38, navigations: 35 },
        { hour: '12:00', patients: 22, navigations: 19 },
        { hour: '13:00', patients: 18, navigations: 15 },
        { hour: '14:00', patients: 29, navigations: 25 },
        { hour: '15:00', patients: 36, navigations: 31 },
        { hour: '16:00', patients: 24, navigations: 20 }
      ],
      languageDistribution: [
        { name: 'English', value: 45, color: '#3B82F6' },
        { name: 'Tamil (தமிழ்)', value: 35, color: '#10B981' },
        { name: 'Hindi (हिन्दी)', value: 12, color: '#F59E0B' },
        { name: 'Telugu (తెలుగు)', value: 8, color: '#8B5CF6' }
      ],
      accessibilityRequests: [
        { name: 'Standard Route', count: 98, color: '#64748B' },
        { name: 'Wheelchair / Ramp', count: 32, color: '#0EA5E9' },
        { name: 'Voice Guidance (Blind)', count: 10, color: '#EC4899' },
        { name: 'High Contrast (Elderly)', count: 8, color: '#F97316' }
      ]
    };
  }
}

export const db = new InMemoryStore();

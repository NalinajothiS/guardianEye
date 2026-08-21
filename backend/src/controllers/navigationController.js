import { vectorStore } from '../rag/vectorStore.js';
import { NavigationAgent } from '../agents/navigationAgent.js';

const navigationAgent = new NavigationAgent();

export const getHospitalNavigationData = async (req, res, next) => {
  try {
    const departments = vectorStore.getAllDepartments();
    const floors = [
      {
        floorNumber: 0,
        floorName: 'Ground Floor (Level 0)',
        wing: 'Main Atrium & Diagnostic Center',
        facilities: ['Main Lobby Reception', 'Emergency Bay', 'Pharmacy (G-110)', 'Radiology (G-102)', 'TPA Billing Desk', 'Cafeteria'],
        elevators: ['Elevator Bank A', 'Elevator Bank B', 'Emergency Express Lift'],
        ramps: ['Main Lobby Zero-Step Tactile Ramp', 'Emergency Ambulance Ramp']
      },
      {
        floorNumber: 1,
        floorName: 'First Floor (Level 1)',
        wing: 'Pathology & Outpatient Clinics',
        facilities: ['Central Pathology Lab (Room 108)', 'Orthopedics & Joint Center (Room 118)', 'Pediatrics Clinic (Room 104)', 'Physical Therapy Gym'],
        elevators: ['Elevator Bank A', 'Elevator Bank B'],
        ramps: ['Central Tower Connecting Skywalk']
      },
      {
        floorNumber: 2,
        floorName: 'Second Floor (Level 2)',
        wing: 'Cardiology & Renal Dialysis Pavilion',
        facilities: ['Cardiology Department (Room 214)', '12-Lead ECG Suite (Room 216)', 'Echocardiography Lab', 'Nephrology & Dialysis Center (Room 228)'],
        elevators: ['Elevator Bank A', 'Elevator Bank B'],
        ramps: ['East-West Bridge']
      },
      {
        floorNumber: 3,
        floorName: 'Third Floor (Level 3)',
        wing: 'Neurosciences & Oncology Institute',
        facilities: ['Neurology & EEG Lab (Room 305)', 'Comprehensive Oncology Center (Room 320)', 'Chemotherapy Daycare Bay', 'Quiet Meditation Lounge'],
        elevators: ['Elevator Bank A', 'Pavilion Express Elevators'],
        ramps: ['Specialty Care Ramp']
      }
    ];

    res.json({
      success: true,
      data: {
        hospitalName: 'GuardianEye Memorial Hospital & Medical Research Center',
        floors,
        departments
      }
    });
  } catch (err) {
    next(err);
  }
};

export const calculateRoute = async (req, res, next) => {
  try {
    const { departmentCode, origin = 'Main Lobby', accessibilityMode = 'STANDARD', language = 'en' } = req.body;

    const dept = vectorStore.getDepartmentByCode(departmentCode) || vectorStore.getAllDepartments()[0];

    const state = await navigationAgent.run({
      ragContext: { targetDepartment: dept },
      routeCriteria: { mode: accessibilityMode },
      language
    });

    res.json({
      success: true,
      data: {
        origin,
        ...state.navigation
      }
    });
  } catch (err) {
    next(err);
  }
};

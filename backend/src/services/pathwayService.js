/**
 * Care Journey / Patient Pathway Generator Service
 * Creates structured sequential care timelines from symptoms, referrals, or doctor orders
 */

export class PathwayService {
  generatePathway({ query, targetDepartment, language = 'en' }) {
    const text = (query || '').toLowerCase();

    // Cardiac Evaluation Pathway
    if (text.includes('cardiac') || text.includes('heart') || text.includes('இதய') || text.includes('दिल') || text.includes('గుండె') || targetDepartment?.code === 'CARD') {
      return {
        id: `journey-${Date.now()}`,
        title: language === 'ta' ? 'இதய பரிசோதனை வழித்தடம் (Cardiac Care Journey)' : language === 'hi' ? 'कार्डियक केयर जर्नी' : language === 'te' ? 'కార్డియాక్ కేర్ జర్నీ' : 'Comprehensive Cardiac Care Journey',
        estimatedTotalTimeMinutes: 80,
        currentStepIndex: 0,
        steps: [
          {
            stepNumber: 1,
            title: language === 'ta' ? 'பதிவு & சரிபார்ப்பு' : 'Patient Registration & Check-in',
            department: 'Main Lobby',
            floor: 'Ground Floor',
            room: 'Counter 2',
            estimatedMinutes: 10,
            icon: 'clipboard-check',
            description: 'Digital MRN verification and TPA/Insurance validation.'
          },
          {
            stepNumber: 2,
            title: language === 'ta' ? 'இதய சிறப்பு மருத்துவர் ஆலோசனை' : 'Cardiology Clinical Consultation',
            department: 'Cardiology',
            floor: 'Floor 2',
            room: 'Room 214',
            estimatedMinutes: 25,
            icon: 'stethoscope',
            description: 'Physical examination & symptom review with Dr. Sarah Jenkins.'
          },
          {
            stepNumber: 3,
            title: language === 'ta' ? '12-லீட் இசிஜி பரிசோதனை' : '12-Lead Electrocardiogram (ECG)',
            department: 'Diagnostic Cardiology',
            floor: 'Floor 2',
            room: 'Room 216',
            estimatedMinutes: 15,
            icon: 'activity',
            description: 'Electrophysiological heart rhythm mapping.'
          },
          {
            stepNumber: 4,
            title: language === 'ta' ? 'இரத்த பரிசோதனை (Cardiac Enzymes)' : 'Central Pathology Blood Draw',
            department: 'Pathology Lab',
            floor: 'Floor 1',
            room: 'Room 108',
            estimatedMinutes: 15,
            icon: 'test-tube',
            description: 'Lipid panel, Troponin-I, and serum electrolytes.'
          },
          {
            stepNumber: 5,
            title: language === 'ta' ? 'முடிவுகள் & பின்தொடர் ஆலோசனை' : 'Results Review & Follow-Up Plan',
            department: 'Cardiology',
            floor: 'Floor 2',
            room: 'Room 214',
            estimatedMinutes: 15,
            icon: 'calendar-check',
            description: 'Final physician review, lifestyle guidance, and prescription dispensing at G-110.'
          }
        ]
      };
    }

    // Orthopedic & Joint Pathway
    if (text.includes('ortho') || text.includes('bone') || text.includes('knee') || text.includes('fracture') || text.includes('எலும்பு') || text.includes('हड्डी') || targetDepartment?.code === 'ORTH') {
      return {
        id: `journey-${Date.now()}`,
        title: 'Orthopedic & Joint Assessment Pathway',
        estimatedTotalTimeMinutes: 70,
        currentStepIndex: 0,
        steps: [
          {
            stepNumber: 1,
            title: 'Outpatient Triage & Registration',
            department: 'Main Lobby',
            floor: 'Ground Floor',
            room: 'Counter 3',
            estimatedMinutes: 10,
            icon: 'clipboard-check',
            description: 'Intake triage and wheelchair assist dispatch if requested.'
          },
          {
            stepNumber: 2,
            title: 'Orthopedic Specialist Examination',
            department: 'Orthopedics',
            floor: 'Floor 1',
            room: 'Room 118',
            estimatedMinutes: 20,
            icon: 'stethoscope',
            description: 'Joint mobility range testing with Dr. Rajeshwar Sharma.'
          },
          {
            stepNumber: 3,
            title: 'Digital X-Ray / Weight-Bearing Views',
            department: 'Radiology',
            floor: 'Ground Floor',
            room: 'Room G-102',
            estimatedMinutes: 20,
            icon: 'camera',
            description: 'High-resolution digital radiography of affected joints.'
          },
          {
            stepNumber: 4,
            title: 'Rehabilitation & Physiotherapy Consultation',
            department: 'Physical Therapy',
            floor: 'Floor 1',
            room: 'Room 120',
            estimatedMinutes: 20,
            icon: 'activity',
            description: 'Exercise regimen prescription and assistive device fitting.'
          }
        ]
      };
    }

    // Default General Care Pathway
    return {
      id: `journey-${Date.now()}`,
      title: 'General Outpatient Navigation Pathway',
      estimatedTotalTimeMinutes: 45,
      currentStepIndex: 0,
      steps: [
        {
          stepNumber: 1,
          title: 'Reception & QR Fast Check-in',
          department: 'Main Lobby',
          floor: 'Ground Floor',
          room: 'Main Desk',
          estimatedMinutes: 10,
          icon: 'clipboard-check',
          description: 'Patient identification & room badge issuance.'
        },
        {
          stepNumber: 2,
          title: 'Physician Consultation',
          department: targetDepartment ? targetDepartment.name : 'Specialist Clinic',
          floor: targetDepartment ? (targetDepartment.floor === 0 ? 'Ground Floor' : `Floor ${targetDepartment.floor}`) : 'Floor 1',
          room: targetDepartment ? `Room ${targetDepartment.room}` : 'Consulting Room',
          estimatedMinutes: 20,
          icon: 'stethoscope',
          description: 'Clinical consultation and preliminary diagnostic review.'
        },
        {
          stepNumber: 3,
          title: 'Diagnostics or Pharmacy Dispensing',
          department: 'Central Pharmacy / Labs',
          floor: 'Ground Floor',
          room: 'Room G-110 / G-108',
          estimatedMinutes: 15,
          icon: 'package-check',
          description: 'Medication fulfillment and next follow-up appointment confirmation.'
        }
      ]
    };
  }
}

export const pathwayService = new PathwayService();

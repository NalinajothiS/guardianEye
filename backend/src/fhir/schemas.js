/**
 * FHIR R4 Resource Validation Schemas & Generators
 * Compatible with HL7 FHIR standard & SMART on FHIR
 */

export const FHIR_RESOURCE_TYPES = {
  PATIENT: 'Patient',
  APPOINTMENT: 'Appointment',
  ENCOUNTER: 'Encounter',
  PRACTITIONER: 'Practitioner',
  OBSERVATION: 'Observation',
  REFERRAL_REQUEST: 'ServiceRequest' // In FHIR R4, ReferralRequest maps to ServiceRequest
};

export const createFHIRPatient = ({
  id,
  mrn,
  name,
  gender = 'male',
  birthDate = '1985-04-12',
  phone = '+91-9876543210',
  language = 'en',
  accessibilityMode = 'STANDARD'
}) => ({
  resourceType: 'Patient',
  id: id || `patient-${Date.now()}`,
  meta: {
    versionId: '1',
    lastUpdated: new Date().toISOString(),
    profile: ['http://hl7.org/fhir/StructureDefinition/Patient']
  },
  identifier: [
    {
      use: 'usual',
      type: {
        coding: [
          {
            system: 'http://terminology.hl7.org/CodeSystem/v2-0203',
            code: 'MR',
            display: 'Medical Record Number'
          }
        ]
      },
      system: 'http://guardianeye.health/patients',
      value: mrn || `MRN-${Math.floor(100000 + Math.random() * 900000)}`
    }
  ],
  active: true,
  name: [
    {
      use: 'official',
      text: name,
      family: name.split(' ').slice(1).join(' ') || name,
      given: [name.split(' ')[0]]
    }
  ],
  telecom: [
    {
      system: 'phone',
      value: phone,
      use: 'mobile'
    }
  ],
  gender,
  birthDate,
  communication: [
    {
      language: {
        coding: [
          {
            system: 'urn:ietf:bcp:47',
            code: language,
            display: language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : 'English'
          }
        ]
      },
      preferred: true
    }
  ],
  extension: [
    {
      url: 'http://guardianeye.health/fhir/StructureDefinition/accessibility-profile',
      valueString: accessibilityMode
    }
  ]
});

export const createFHIRAppointment = ({
  id,
  patientId,
  patientName,
  practitionerId,
  practitionerName,
  departmentCode,
  departmentName,
  start,
  end,
  status = 'booked',
  description
}) => ({
  resourceType: 'Appointment',
  id: id || `apt-${Date.now()}`,
  meta: {
    lastUpdated: new Date().toISOString(),
    profile: ['http://hl7.org/fhir/StructureDefinition/Appointment']
  },
  status: status || 'booked',
  serviceCategory: [
    {
      coding: [
        {
          system: 'http://guardianeye.health/service-categories',
          code: departmentCode,
          display: departmentName
        }
      ]
    }
  ],
  description: description || `Outpatient Consult - ${departmentName}`,
  start: start || new Date(Date.now() + 3600000).toISOString(),
  end: end || new Date(Date.now() + 5400000).toISOString(),
  participant: [
    {
      actor: {
        reference: `Patient/${patientId}`,
        display: patientName
      },
      status: 'accepted'
    },
    {
      actor: {
        reference: `Practitioner/${practitionerId}`,
        display: practitionerName
      },
      status: 'accepted'
    }
  ]
});

export const createFHIRObservation = ({
  id,
  patientId,
  code,
  display,
  value,
  unit,
  interpretation = 'Normal',
  effectiveDateTime = new Date().toISOString()
}) => ({
  resourceType: 'Observation',
  id: id || `obs-${Date.now()}`,
  status: 'final',
  category: [
    {
      coding: [
        {
          system: 'http://terminology.hl7.org/CodeSystem/observation-category',
          code: 'vital-signs',
          display: 'Vital Signs'
        }
      ]
    }
  ],
  code: {
    coding: [
      {
        system: 'http://loinc.org',
        code: code || '85354-9',
        display: display || 'Blood pressure panel'
      }
    ],
    text: display
  },
  subject: {
    reference: `Patient/${patientId}`
  },
  effectiveDateTime,
  valueQuantity: {
    value,
    unit,
    system: 'http://unitsofmeasure.org'
  },
  interpretation: [
    {
      coding: [
        {
          system: 'http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',
          code: interpretation === 'High' ? 'H' : interpretation === 'Low' ? 'L' : 'N',
          display: interpretation
        }
      ]
    }
  ]
});

export const createFHIRReferralRequest = ({
  id,
  patientId,
  patientName,
  requesterName,
  targetDepartment,
  priority = 'routine',
  reasonCode = 'CARDIAC_EVALUATION',
  reasonText = 'Referral for Cardiac Evaluation and ECG'
}) => ({
  resourceType: 'ServiceRequest',
  id: id || `ref-${Date.now()}`,
  status: 'active',
  intent: 'order',
  priority: priority || 'routine',
  code: {
    coding: [
      {
        system: 'http://snomed.info/sct',
        code: '103693007',
        display: reasonText
      }
    ],
    text: reasonText
  },
  subject: {
    reference: `Patient/${patientId}`,
    display: patientName
  },
  requester: {
    display: requesterName || 'City Health Clinic'
  },
  performer: [
    {
      display: targetDepartment || 'Cardiology Department'
    }
  ],
  authoredOn: new Date().toISOString()
});

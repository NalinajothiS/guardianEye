import {
  mockFHIRPatients,
  mockFHIRAppointments,
  mockFHIRObservations,
  mockFHIRReferrals,
  mockFHIRPractitioners
} from '../fhir/mockData.js';

export const getFHIRPatient = async (req, res) => {
  const { id } = req.params;
  const patient = mockFHIRPatients.find((p) => p.id === id || p.identifier?.[0]?.value === id);

  if (!patient) {
    return res.status(404).json({
      resourceType: 'OperationOutcome',
      issue: [
        {
          severity: 'error',
          code: 'not-found',
          diagnostics: `Patient resource with ID ${id} not found.`
        }
      ]
    });
  }

  res.setHeader('Content-Type', 'application/fhir+json');
  res.json(patient);
};

export const getFHIRAppointment = async (req, res) => {
  const { id } = req.params;
  const appointment = mockFHIRAppointments.find((a) => a.id === id);

  if (!appointment) {
    return res.status(404).json({
      resourceType: 'OperationOutcome',
      issue: [
        {
          severity: 'error',
          code: 'not-found',
          diagnostics: `Appointment resource with ID ${id} not found.`
        }
      ]
    });
  }

  res.setHeader('Content-Type', 'application/fhir+json');
  res.json(appointment);
};

export const getFHIRObservation = async (req, res) => {
  const { id } = req.params;
  const observation = mockFHIRObservations.find((o) => o.id === id);

  if (!observation) {
    return res.status(404).json({
      resourceType: 'OperationOutcome',
      issue: [
        {
          severity: 'error',
          code: 'not-found',
          diagnostics: `Observation resource with ID ${id} not found.`
        }
      ]
    });
  }

  res.setHeader('Content-Type', 'application/fhir+json');
  res.json(observation);
};

export const getFHIRReferral = async (req, res) => {
  const { id } = req.params;
  const referral = mockFHIRReferrals.find((r) => r.id === id);

  if (!referral) {
    return res.status(404).json({
      resourceType: 'OperationOutcome',
      issue: [
        {
          severity: 'error',
          code: 'not-found',
          diagnostics: `ServiceRequest/Referral resource with ID ${id} not found.`
        }
      ]
    });
  }

  res.setHeader('Content-Type', 'application/fhir+json');
  res.json(referral);
};

export const getFHIRBundle = async (req, res) => {
  const bundle = {
    resourceType: 'Bundle',
    id: `bundle-${Date.now()}`,
    type: 'searchset',
    total:
      mockFHIRPatients.length +
      mockFHIRAppointments.length +
      mockFHIRObservations.length +
      mockFHIRReferrals.length +
      mockFHIRPractitioners.length,
    entry: [
      ...mockFHIRPatients.map((resource) => ({ resource, fullUrl: `http://guardianeye.health/fhir/Patient/${resource.id}` })),
      ...mockFHIRAppointments.map((resource) => ({ resource, fullUrl: `http://guardianeye.health/fhir/Appointment/${resource.id}` })),
      ...mockFHIRObservations.map((resource) => ({ resource, fullUrl: `http://guardianeye.health/fhir/Observation/${resource.id}` })),
      ...mockFHIRReferrals.map((resource) => ({ resource, fullUrl: `http://guardianeye.health/fhir/ServiceRequest/${resource.id}` })),
      ...mockFHIRPractitioners.map((resource) => ({ resource, fullUrl: `http://guardianeye.health/fhir/Practitioner/${resource.id}` }))
    ]
  };

  res.setHeader('Content-Type', 'application/fhir+json');
  res.json(bundle);
};

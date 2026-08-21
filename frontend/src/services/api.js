const API_BASE = '/api';

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  register: async (userData) => {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },

  getCurrentUser: async (token) => {
    const res = await fetch(`${API_BASE}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  },

  // AI Chat & LangGraph Assistant
  sendChatMessage: async ({ query, language = 'en', accessibilityMode = 'STANDARD', token }) => {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ query, language, accessibilityMode })
    });
    return res.json();
  },

  // Voice Interaction
  sendVoiceTranscript: async ({ transcript, language = 'en', accessibilityMode = 'STANDARD', token }) => {
    const res = await fetch(`${API_BASE}/voice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ transcript, language, accessibilityMode })
    });
    return res.json();
  },

  // Medical Language Simplifier
  simplifyMedicalTerm: async ({ medicalText, language = 'en', token }) => {
    const res = await fetch(`${API_BASE}/simplify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ medicalText, language })
    });
    return res.json();
  },

  // Care Journey Generator
  generateCareJourney: async ({ referralText, departmentCode, language = 'en', token }) => {
    const res = await fetch(`${API_BASE}/care-journey`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ referralText, departmentCode, language })
    });
    return res.json();
  },

  getCareJourneys: async (token) => {
    const res = await fetch(`${API_BASE}/care-journey`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  // Hospital Navigation & Layout
  getNavigationData: async (token) => {
    const res = await fetch(`${API_BASE}/navigation`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  calculateRoute: async ({ departmentCode, origin = 'Main Lobby', accessibilityMode = 'STANDARD', language = 'en', token }) => {
    const res = await fetch(`${API_BASE}/navigation/route`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ departmentCode, origin, accessibilityMode, language })
    });
    return res.json();
  },

  // Analytics & Operations
  getAnalytics: async (token) => {
    const res = await fetch(`${API_BASE}/analytics`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  getPatientQueue: async (token) => {
    const res = await fetch(`${API_BASE}/operations/patients`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  getReferrals: async (token) => {
    const res = await fetch(`${API_BASE}/operations/referrals`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  updateReferralStatus: async ({ id, status, token }) => {
    const res = await fetch(`${API_BASE}/operations/referrals/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  getMissedFollowUps: async (token) => {
    const res = await fetch(`${API_BASE}/operations/missed-followups`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  triggerRecall: async ({ patientName, phone, method, token }) => {
    const res = await fetch(`${API_BASE}/operations/trigger-recall`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ patientName, phone, method })
    });
    return res.json();
  },

  // FHIR Endpoints
  getFHIRResource: async ({ resourceType, id, token }) => {
    const res = await fetch(`${API_BASE}/fhir/${resourceType.toLowerCase()}/${id}`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  },

  getFHIRBundle: async (token) => {
    const res = await fetch(`${API_BASE}/fhir/bundle`, {
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
    });
    return res.json();
  }
};

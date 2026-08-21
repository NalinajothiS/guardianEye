import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    id: 'u-patient-01',
    name: 'Harini Sundararaman',
    email: 'patient@guardianeye.health',
    role: 'PATIENT', // 'PATIENT' | 'HOSPITAL_ADMIN' | 'CLINIC_STAFF'
    language: 'ta',
    phone: '+91-9840123456'
  },
  token: 'mock_jwt_token_for_guardianeye_demo',
  isAuthenticated: true,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    switchRole: (state, action) => {
      const role = action.payload;
      if (role === 'HOSPITAL_ADMIN') {
        state.user = {
          id: 'u-admin-01',
          name: 'Dr. Alistair Sterling (CMO)',
          email: 'admin@guardianeye.health',
          role: 'HOSPITAL_ADMIN',
          language: 'en',
          phone: '+91-9884099999'
        };
      } else if (role === 'CLINIC_STAFF') {
        state.user = {
          id: 'u-clinic-01',
          name: 'Adyar Primary Care Desk',
          email: 'clinic@guardianeye.health',
          role: 'CLINIC_STAFF',
          language: 'ta',
          phone: '+91-44-24901122'
        };
      } else {
        state.user = {
          id: 'u-patient-01',
          name: 'Harini Sundararaman',
          email: 'patient@guardianeye.health',
          role: 'PATIENT',
          language: 'ta',
          phone: '+91-9840123456'
        };
      }
    },
    setLanguage: (state, action) => {
      if (state.user) {
        state.user.language = action.payload;
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    }
  }
});

export const { setUser, switchRole, setLanguage, logout } = authSlice.actions;
export default authSlice.reducer;

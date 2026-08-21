import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mode: 'STANDARD', // 'STANDARD' | 'WHEELCHAIR' | 'BLIND' | 'DEAF' | 'ELDERLY'
  highContrast: false,
  largeText: false,
  screenReaderActive: false,
  audioFeedbackEnabled: true
};

const accessibilitySlice = createSlice({
  name: 'accessibility',
  initialState,
  reducers: {
    setAccessibilityMode: (state, action) => {
      state.mode = action.payload;
      if (action.payload === 'ELDERLY') {
        state.largeText = true;
      }
      if (action.payload === 'BLIND') {
        state.audioFeedbackEnabled = true;
        state.screenReaderActive = true;
      }
    },
    toggleHighContrast: (state) => {
      state.highContrast = !state.highContrast;
    },
    toggleLargeText: (state) => {
      state.largeText = !state.largeText;
    },
    toggleAudioFeedback: (state) => {
      state.audioFeedbackEnabled = !state.audioFeedbackEnabled;
    }
  }
});

export const {
  setAccessibilityMode,
  toggleHighContrast,
  toggleLargeText,
  toggleAudioFeedback
} = accessibilitySlice.actions;

export default accessibilitySlice.reducer;

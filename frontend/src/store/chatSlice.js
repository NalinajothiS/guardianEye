import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  messages: [
    {
      id: 'welcome-01',
      sender: 'ai',
      text: 'Hello! I am GuardianEye, your AI Patient Navigation & Hospital Assistant. I can guide you to any department, explain doctor notes, show wheelchair accessible routes, or generate your care pathway in English, Tamil, Hindi, or Telugu.',
      tamilText: 'வணக்கம்! நான் கார்டியன்ஐ (GuardianEye). நீங்கள் செல்ல வேண்டிய துறை அல்லது மருத்துவ விளக்கத்திற்கு என்னிடம் கேட்கலாம்.',
      timestamp: new Date().toISOString(),
      intent: 'GREETING'
    }
  ],
  language: 'ta', // Default to Tamil as requested in demo flow
  isVoiceListening: false,
  isAudioPlaying: false,
  loading: false,
  error: null
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action) => {
      state.messages.push({
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        timestamp: new Date().toISOString(),
        ...action.payload
      });
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setVoiceListening: (state, action) => {
      state.isVoiceListening = action.payload;
    },
    setAudioPlaying: (state, action) => {
      state.isAudioPlaying = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearChat: (state) => {
      state.messages = [initialState.messages[0]];
    }
  }
});

export const {
  addMessage,
  setLanguage,
  setVoiceListening,
  setAudioPlaying,
  setLoading,
  clearChat
} = chatSlice.actions;

export default chatSlice.reducer;

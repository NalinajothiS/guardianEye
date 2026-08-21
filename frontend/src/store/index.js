import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import chatReducer from './chatSlice.js';
import navigationReducer from './navigationSlice.js';
import accessibilityReducer from './accessibilitySlice.js';
import operationsReducer from './operationsSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    navigation: navigationReducer,
    accessibility: accessibilityReducer,
    operations: operationsReducer
  }
});

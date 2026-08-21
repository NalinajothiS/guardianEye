import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentFloor: 0, // 0 = Ground, 1, 2, 3
  selectedDepartment: null,
  activeRoute: null,
  destinationRoom: null,
  isNavigating: false,
  originLocation: 'Main Lobby (Ground Floor)',
  navigationHistory: []
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setCurrentFloor: (state, action) => {
      state.currentFloor = action.payload;
    },
    setSelectedDepartment: (state, action) => {
      state.selectedDepartment = action.payload;
      if (action.payload?.floor !== undefined) {
        state.currentFloor = action.payload.floor;
      }
    },
    setActiveRoute: (state, action) => {
      state.activeRoute = action.payload;
      state.isNavigating = true;
      if (action.payload?.floor !== undefined) {
        state.currentFloor = action.payload.floor;
      }
      if (action.payload?.room) {
        state.destinationRoom = action.payload.room;
      }
    },
    clearRoute: (state) => {
      state.activeRoute = null;
      state.isNavigating = false;
      state.destinationRoom = null;
    }
  }
});

export const {
  setCurrentFloor,
  setSelectedDepartment,
  setActiveRoute,
  clearRoute
} = navigationSlice.actions;

export default navigationSlice.reducer;

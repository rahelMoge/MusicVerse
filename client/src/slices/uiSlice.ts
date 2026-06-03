import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState } from '../types';

const initialState: UIState = {
  darkMode: localStorage.getItem('darkMode') !== 'false',
  sidebarOpen: true,
  videoModalOpen: false,
  currentVideo: null,
  isLoading: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('darkMode', String(state.darkMode));
      if (state.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    openVideoModal: (state, action: PayloadAction<string>) => {
      state.videoModalOpen = true;
      state.currentVideo = action.payload;
    },
    closeVideoModal: (state) => {
      state.videoModalOpen = false;
      state.currentVideo = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  toggleDarkMode,
  toggleSidebar,
  setSidebarOpen,
  openVideoModal,
  closeVideoModal,
  setLoading,
} = uiSlice.actions;

export default uiSlice.reducer;

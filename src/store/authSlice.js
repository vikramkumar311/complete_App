import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: false,
  user: null,
};

// Check if user is already logged in from localStorage
const savedAuth = localStorage.getItem('auth');
if (savedAuth) {
  try {
    const parsedAuth = JSON.parse(savedAuth);
    initialState.isLoggedIn = parsedAuth.isLoggedIn;
    initialState.user = parsedAuth.user;
  } catch (error) {
    console.error('Error parsing saved auth:', error);
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      // Persist to localStorage
      localStorage.setItem('auth', JSON.stringify({
        isLoggedIn: true,
        user: action.payload
      }));
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem('auth');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

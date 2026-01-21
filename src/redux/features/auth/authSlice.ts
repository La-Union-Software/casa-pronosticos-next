import { createSlice } from "@reduxjs/toolkit";

const AUTH = "auth";

const initialState = {
  isLoading: false,
  userData: {},
  errorMessage: null,
  successful: null,
};

export const authSlice = createSlice({
  name: AUTH,
  initialState,
  reducers: {
    startLoading: (state) => {
      state.isLoading = true;
    },
    onSignIn: (state, action) => {
      state.userData = action.payload.userData;
    },
    onError: (state, action) => {
      state.errorMessage = action.payload.msg;
    },
    onLogout: (state) => {
    },
    onRememberUser: (state, action) => {},
  },
});

export const { onSignIn, startLoading, onError, onLogout } = authSlice.actions;
export default authSlice.reducer;

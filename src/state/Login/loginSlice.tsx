import { createSlice } from '@reduxjs/toolkit';
import { loginUserApi } from './api';
 
interface LoginState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: LoginState = {
  loading: false,
  success: false,
  error: null,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    resetLoginState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUserApi.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(loginUserApi.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(loginUserApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetLoginState } = loginSlice.actions;
export default loginSlice.reducer;

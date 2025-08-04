import { createSlice } from '@reduxjs/toolkit';
import { registerUserApi, validateCompanyApi } from './api';

interface RegisterState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

interface ValidateCompanyState {
  loading: boolean;
  success: boolean;
  error: string | null;
  data: any; 
}

interface CombinedState {
  register: RegisterState;
  validateCompany: ValidateCompanyState;
}

const initialState: CombinedState = {
  register: {
    loading: false,
    success: false,
    error: null,
  },
  validateCompany: {
    loading: false,
    success: false,
    error: null,
    data: null,
  },
};

const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    resetRegisterState: (state) => {
      state.register = { ...initialState.register };
    },
    resetValidateCompanyState: (state) => {
      state.validateCompany = { ...initialState.validateCompany };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUserApi.pending, (state) => {
        state.register.loading = true;
        state.register.success = false;
        state.register.error = null;
      })
      .addCase(registerUserApi.fulfilled, (state) => {
        state.register.loading = false;
        state.register.success = true;
      })
      .addCase(registerUserApi.rejected, (state, action) => {
        state.register.loading = false;
        state.register.error = action.payload as string;
      });

    builder
      .addCase(validateCompanyApi.pending, (state) => {
        state.validateCompany.loading = true;
        state.validateCompany.success = false;
        state.validateCompany.error = null;
        state.validateCompany.data = null;
      })
      .addCase(validateCompanyApi.fulfilled, (state, action) => {
        state.validateCompany.loading = false;
        state.validateCompany.success = true;
        state.validateCompany.data = action.payload;
      })
      .addCase(validateCompanyApi.rejected, (state, action) => {
        state.validateCompany.loading = false;
        state.validateCompany.error = action.payload as string;
        state.validateCompany.data = null;
      });
  },
});

export const { resetRegisterState, resetValidateCompanyState } = registerSlice.actions;
export default registerSlice.reducer;

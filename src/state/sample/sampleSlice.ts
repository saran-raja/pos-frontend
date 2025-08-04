import { createSlice } from '@reduxjs/toolkit';
import { sampleApi } from './api';

export interface Sample {
  description: string,
  message: string
}

interface SampleState {
  products: Sample[];
  loading: boolean;
  error: string | null;
}

const initialState: SampleState = {
  products: [],
  loading: false,
  error: null,
};



const sampleSlice = createSlice({
  name: 'sample',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sampleApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sampleApi.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(sampleApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});


export default sampleSlice.reducer;

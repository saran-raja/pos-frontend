import { createSlice } from "@reduxjs/toolkit";
import { fetchInventoryByCompanyApi } from "./api";

export interface InventoryItem {
  productName: string;
  quantityInStock: number;
  lastRestocked: string;
}

interface InventoryState {
  data: InventoryItem[];
  loading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  data: [],
  loading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventoryByCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventoryByCompanyApi.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.body || [];
      })
      .addCase(fetchInventoryByCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default inventorySlice.reducer;

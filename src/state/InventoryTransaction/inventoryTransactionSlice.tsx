import { createSlice } from '@reduxjs/toolkit';
import { fetchInventoryTransactionByCompanyApi } from './api';

interface Transaction {
  productName: string;
  employeeName: string;
  transactionType: string;
  quantity: number;
  transactionDate: string;
}

interface InventoryTransactionState {
  loading: boolean;
  error: string | null;
  transactions: Transaction[];
}

const initialState: InventoryTransactionState = {
  loading: false,
  error: null,
  transactions: [],
};

const inventoryTransactionSlice = createSlice({
  name: 'inventoryTransaction',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventoryTransactionByCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventoryTransactionByCompanyApi.fulfilled, (state, action) => {
        state.loading = false;
        state.transactions = action.payload?.body || [];
      })
      .addCase(fetchInventoryTransactionByCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Failed to fetch transactions';
      });
  },
});

export default inventoryTransactionSlice.reducer;

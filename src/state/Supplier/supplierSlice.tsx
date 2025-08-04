import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createSupplierApi, getSupplierByCompanyApi } from "./api";

// Types
export interface Supplier {
  supplierId: number;
  guuid: string;
  companyId: number;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
}

interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  errorCode: string | null;
  body: T;
}

// State
interface SupplierState {
  suppliers: Supplier[];
  loading: boolean;
  error: string | null;
}

const initialState: SupplierState = {
  suppliers: [],
  loading: false,
  error: null,
};

// Slice
const supplierSlice = createSlice({
  name: "supplier",
  initialState,
  reducers: {
    resetSupplierState: () => initialState,
  },
  extraReducers: (builder) => {
    // Create Supplier
    builder
      .addCase(createSupplierApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSupplierApi.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createSupplierApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create supplier.";
      });

    // Get Suppliers
    builder
      .addCase(getSupplierByCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getSupplierByCompanyApi.fulfilled,
        (state, action: PayloadAction<ApiResponse<Supplier[]>>) => {
          state.loading = false;
          state.suppliers = Array.isArray(action.payload.body)
            ? action.payload.body
            : [];
        }
      )
      .addCase(getSupplierByCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch suppliers.";
      });
  },
});

export const { resetSupplierState } = supplierSlice.actions;
export default supplierSlice.reducer;

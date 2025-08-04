import { createSlice } from "@reduxjs/toolkit";
import {
  getAllProductByCompanyApi,
  lowStockProductsApi,
  newProductApi,
} from "./api";
interface ProductState {
  loading: boolean;
  success: boolean;
  error: string | null;
  allProducts: any[];
  allProductsLoading: boolean;
  allProductsError: string | null;
  lowStockLoading: boolean;
  lowStockProducts: any[];
}

const initialState: ProductState = {
  loading: false,
  success: false,
  error: null,
  allProducts: [],
  allProductsLoading: false,
  allProductsError: null,
  lowStockLoading: false,
  lowStockProducts: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    resetProductState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(newProductApi.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(newProductApi.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(newProductApi.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload as string;
      })

      .addCase(getAllProductByCompanyApi.pending, (state) => {
        state.allProductsLoading = true;
        state.allProductsError = null;
      })
      .addCase(getAllProductByCompanyApi.fulfilled, (state, action) => {
        state.allProductsLoading = false;
        state.allProducts = action.payload?.body ?? [];
      })
      .addCase(getAllProductByCompanyApi.rejected, (state, action) => {
        state.allProductsLoading = false;
        state.allProductsError = action.payload as string;
      })
      .addCase(lowStockProductsApi.pending, (state) => {
        state.lowStockLoading = true;
      })
      .addCase(lowStockProductsApi.fulfilled, (state, action) => {
        state.lowStockLoading = false;
        state.lowStockProducts = action.payload.body ?? [];
      })
      .addCase(lowStockProductsApi.rejected, (state) => {
        state.lowStockLoading = false;
        state.lowStockProducts = [];
      });
  },
});

export const { resetProductState } = productSlice.actions;
export default productSlice.reducer;

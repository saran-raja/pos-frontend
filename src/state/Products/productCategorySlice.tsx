import { createSlice } from '@reduxjs/toolkit';
import { createProductCategoryApi, getProductCategoryByCompany } from './api';
 
interface ProductCategory {
  id: number;
  categoryName: string;
}
interface ProductCategoryState {
  loading: boolean;
  success: boolean;
  error: string | null;
  categories: ProductCategory[]; 
}

const initialState: ProductCategoryState = {
  loading: false,
  success: false,
  error: null,
  categories: [],
};

const productCategorySlice = createSlice({
  name: 'productCategory',
  initialState,
  reducers: {
    resetCategoryState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProductCategoryApi.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createProductCategoryApi.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createProductCategoryApi.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload as string;
      })

      .addCase(getProductCategoryByCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductCategoryByCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.body; 
      })
      .addCase(getProductCategoryByCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

  },
});

export const { resetCategoryState } = productCategorySlice.actions;
export default productCategorySlice.reducer;

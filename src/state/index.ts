import { configureStore } from '@reduxjs/toolkit';
import type { ThunkAction, Action } from '@reduxjs/toolkit';
import type { UnknownAction } from 'redux';
import sampleReducer from './sample/sampleSlice'
import registerSlice from './register/registerSlice'
import loginSlice from './Login/loginSlice';
import productSlice from './Products/productSlice'
import productCategorySlice from './Products/productCategorySlice'
import adminSlice from './Admin/adminSlice'
import supplierSlice from './Supplier/supplierSlice'
import inventorySlice from './Inventory/inventorySlice'
import inventoryTransactionSlice from './InventoryTransaction/inventoryTransactionSlice'

export const store = configureStore({
  reducer: {
    sample: sampleReducer,
    register: registerSlice,
    login: loginSlice,
    product: productSlice,
    productCategory: productCategorySlice,
    admin: adminSlice,
    supplier: supplierSlice,
    inventory:inventorySlice,
    inventoryTransaction: inventoryTransactionSlice,

  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string> | UnknownAction
>;



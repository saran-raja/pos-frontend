
import { ADD_TRANSACTION_STOCK_FOR_Product, FETCH_ALL_INVENTORY_TRANSACTION_BY_COMPANY } from "@/services/apiList";

export const fetchInventoryTransactionByCompanyApi = FETCH_ALL_INVENTORY_TRANSACTION_BY_COMPANY.generateAsyncThunk(
    'inventory/get-inventory/transaction'
);
export const addInventoryStockForProduct = ADD_TRANSACTION_STOCK_FOR_Product.generateAsyncThunk(
    'inventory/add-transaction'
);


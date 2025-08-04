
import { FETCH_ALL_INVENTORY_FOR_COMPANY } from "@/services/apiList";

export const fetchInventoryByCompanyApi = FETCH_ALL_INVENTORY_FOR_COMPANY.generateAsyncThunk(
    'inventory/get-inventory'
);


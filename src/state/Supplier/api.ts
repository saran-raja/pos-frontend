import { CREATE_SUPPLIER, GET_SUPPLIER_BY_COMPANY } from "@/services/apiList"

export const createSupplierApi = CREATE_SUPPLIER.generateAsyncThunk(
    'supplier/new-supplier'
)
export const getSupplierByCompanyApi = GET_SUPPLIER_BY_COMPANY.generateAsyncThunk(
    'supplier/get-supplier'
)
import { APIData, APIMethod } from "./apiHandler";

export const SAMPLE_API: APIData = new APIData(
  '/auth/test',
  APIMethod.GET
);
export const REGISTER_USER: APIData = new APIData(
  '/auth/register', APIMethod.POST
)
export const LOGIN_USER: APIData = new APIData(
  '/auth/login', APIMethod.POST
)
export const CREATE_PRODUCTS: APIData = new APIData(
  '/product/tenantId/add-product', APIMethod.POST
)
export const CREATE_PRODUCT_CATEGORY = new APIData(
  'product/tenantId/new-product-category', APIMethod.POST
)
export const GET_PRODUCT_CATEGORY_BY_COMPANY = new APIData(
  '/product/tenantId/get-product-by-company', APIMethod.GET
)
export const GET_ALL_COMPANY = new APIData(
  'company/get-all-company', APIMethod.GET
)
// export const GET_ALL_COMPANY = new APIData(
//   'company/tenantId/get-all-company', APIMethod.GET
// )
export const VALIDATE_COMPANY = new APIData(
  'company/validate-company', APIMethod.GET
)
export const GET_ALL_PRODUCTS_BY_COMPANY = new APIData(
  'product/all-products/tenantId', APIMethod.GET
)
export const CREATE_COMPANY = new APIData(
  'company/create-company', APIMethod.POST
)
export const CREATE_SUPPLIER = new APIData(
  'supplier/new-supplier/tenantId', APIMethod.POST
)
export const GET_SUPPLIER_BY_COMPANY = new APIData(
  'supplier/get-supplier/tenantId', APIMethod.GET
)
export const CREATE_NEW_ROLE = new APIData(
  'role/create-role/tenantId', APIMethod.POST
)

export const FETCH_ALL_ROLE_BY_COMPANY = new APIData(
  'role/get-Role/tenantId', APIMethod.GET
)

export const IMPORT_PRODUCTS = new APIData(
  "product/tenantId/import", APIMethod.POST
)

export const FETCH_ALL_INVENTORY_FOR_COMPANY = new APIData(
  'inventory/get-inventory/tenantId', APIMethod.GET
)
export const FETCH_ALL_INVENTORY_TRANSACTION_BY_COMPANY = new APIData(
  'inventory/tenantId/get-inventory/transaction', APIMethod.GET
)
export const ADD_TRANSACTION_STOCK_FOR_Product = new APIData(
  'inventory/add-transaction/tenantId', APIMethod.POST
)

export const GET_LOW_STOCK_PRODUCTS = new APIData(
  'product/tenantId/get-low-stock', APIMethod.GET
)


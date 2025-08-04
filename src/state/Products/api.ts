import { CREATE_PRODUCT_CATEGORY, CREATE_PRODUCTS, GET_ALL_PRODUCTS_BY_COMPANY, GET_LOW_STOCK_PRODUCTS, GET_PRODUCT_CATEGORY_BY_COMPANY, IMPORT_PRODUCTS, } from "@/services/apiList";


export const newProductApi = CREATE_PRODUCTS.generateAsyncThunk(
    'product/add-product'
);
export const createProductCategoryApi = CREATE_PRODUCT_CATEGORY.generateAsyncThunk(
    'product/new-product-category');

export const getProductCategoryByCompany = GET_PRODUCT_CATEGORY_BY_COMPANY.generateAsyncThunk(
    'product/get-product-by-company'
)
export const getAllProductByCompanyApi = GET_ALL_PRODUCTS_BY_COMPANY.generateAsyncThunk(
    'product/all-products'
)

export const importProductsApi = IMPORT_PRODUCTS.generateAsyncThunk(
    'product/import'
)
export const lowStockProductsApi = GET_LOW_STOCK_PRODUCTS.generateAsyncThunk(
    'product/get-low-stock'
)







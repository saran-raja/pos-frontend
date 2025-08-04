import { APIData } from "@/services/apiHandler";
import { CREATE_COMPANY, CREATE_NEW_ROLE, FETCH_ALL_ROLE_BY_COMPANY, GET_ALL_COMPANY } from "@/services/apiList";


export const getAllCompanyApi = GET_ALL_COMPANY.generateAsyncThunk(
    'company/get-all-company'
)
export const createCompanyApi = CREATE_COMPANY.generateAsyncThunk(
    'company/create-company'
)

export const createNewRoleApi = CREATE_NEW_ROLE.generateAsyncThunk(
    'role/create-role'
)
export const fetchAllRoleByCompanyApi = FETCH_ALL_ROLE_BY_COMPANY.generateAsyncThunk(
    'role/get-Role'
)

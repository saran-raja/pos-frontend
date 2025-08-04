import { APIMethod } from "@/services/apiHandler";
import { REGISTER_USER, VALIDATE_COMPANY } from "@/services/apiList";

export const registerUserApi = REGISTER_USER.generateAsyncThunk(
    'auth/register'
);
export const validateCompanyApi = VALIDATE_COMPANY.generateAsyncThunk(
    'company/validate-company'
);

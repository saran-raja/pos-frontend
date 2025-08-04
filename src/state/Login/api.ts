import { LOGIN_USER } from "@/services/apiList";

export const loginUserApi = LOGIN_USER.generateAsyncThunk(
    '/auth/login'
);

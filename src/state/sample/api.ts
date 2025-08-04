import { SAMPLE_API } from "@/services/apiList";

export const sampleApi = SAMPLE_API.generateAsyncThunk(
    '/api/auth/test'
);

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  createCompanyApi,
  createNewRoleApi,
  fetchAllRoleByCompanyApi,
  getAllCompanyApi,
} from "./api";
import { Company, Role } from "./types";

interface AdminState {
  companies: Company[];
  roles: Role[];
  loading: boolean;
  error: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  errorCode: string | null;
  body: T;
}

const initialState: AdminState = {
  companies: [],
  roles: [],
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    resetAdminState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getAllCompanyApi.fulfilled,
        (state, action: PayloadAction<ApiResponse<Company[]>>) => {
          state.loading = false;
          state.companies = Array.isArray(action.payload.body)
            ? action.payload.body
            : [];
        }
      )
      .addCase(getAllCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create Company
      .addCase(createCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        createCompanyApi.fulfilled,
        (state, action: PayloadAction<ApiResponse<Company>>) => {
          state.loading = false;
          if (action.payload.success) {
            state.companies.push(action.payload.body);
          }
        }
      )
      .addCase(createCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // .addCase(getAllRolesApi.pending, (state) => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(
      //   getAllRolesApi.fulfilled,
      //   (state, action: PayloadAction<ApiResponse<Role[]>>) => {
      //     state.loading = false;
      //     state.roles = Array.isArray(action.payload.body)
      //       ? action.payload.body
      //       : [];
      //   }
      // )
      // .addCase(getAllRolesApi.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload as string;
      // })

      // Create Role
      .addCase(createNewRoleApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        createNewRoleApi.fulfilled,
        (state, action: PayloadAction<ApiResponse<Role>>) => {
          state.loading = false;
          if (action.payload.success) {
            state.roles.push(action.payload.body);
          }
        }
      )
      .addCase(createNewRoleApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
            // Fetch All Roles by Company
      .addCase(fetchAllRoleByCompanyApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
  fetchAllRoleByCompanyApi.fulfilled,
  (state, action: PayloadAction<ApiResponse<any[]>>) => {
    state.loading = false;

    const apiRoles = action.payload.body ?? [];

    state.roles = apiRoles.map((role: any) => ({
      id: role.id,
      name: role.roleName || "Unnamed Role",
      description: role.description || "N/A",
      isActive: role.isActive ?? true, 
    }));
  }
)

      .addCase(fetchAllRoleByCompanyApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

  },
});

export const { resetAdminState } = adminSlice.actions;
export default adminSlice.reducer;

import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const API = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export enum APIMethod {
  POST,
  GET,
  PUT,
  DELETE,
}

type PathParamKeys = "tenantId" | "userId";
type PathRecord = Partial<Record<PathParamKeys, string>>;

export interface RequestParams<T> {
  bodyParam?: T;
  pathParam?: PathRecord;
  queryParam?: Record<string, string | number | boolean>;
}

export class APIData {
  constructor(public path: string, public method: APIMethod) {}

  private buildPath(
    pathParam?: PathRecord,
    queryParam?: Record<string, string | number | boolean>
  ): string {
    const parts = this.path.split("/");
    const finalPath = parts
      .map((part) =>
        pathParam?.[part as PathParamKeys]
          ? pathParam[part as PathParamKeys]
          : part
      )
      .join("/");

    if (queryParam) {
      const queryString = new URLSearchParams(
        Object.entries(queryParam).reduce((acc, [key, value]) => {
          acc[key] = String(value);
          return acc;
        }, {} as Record<string, string>)
      ).toString();
      return `${finalPath}?${queryString}`;
    }

    return finalPath;
  }
  private async request<T>(
    params?: RequestParams<T>,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse> {
    const url = this.buildPath(params?.pathParam, params?.queryParam);
    const data = params?.bodyParam;

    const isFormData =
      typeof FormData !== "undefined" && data instanceof FormData;

    const finalConfig = {
      ...config,
      headers: {
        ...config?.headers,
        ...(isFormData ? { "Content-Type": "multipart/form-data" } : {}),
      },
    };

    console.log("Requesting URL:", url, "with data:", data);

    switch (this.method) {
      case APIMethod.POST:
        return API.post(url, data, finalConfig);
      case APIMethod.GET:
        return API.get(url, finalConfig);
      case APIMethod.PUT:
        return API.put(url, data, finalConfig);
      case APIMethod.DELETE:
        return API.delete(url, { data, ...finalConfig });
    }
  }

  public generateAsyncThunk<T>(type: string) {
    return createAsyncThunk<any, RequestParams<T> | undefined>(
      type,
      async (params, { rejectWithValue, fulfillWithValue }) => {
        try {
          const response = await this.request(params);
          return fulfillWithValue(response.data);
        } catch (err) {
          const error = err as AxiosError;
          return rejectWithValue(error.response?.data ?? error.message);
        }
      }
    );
  }
}

API.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          const currentTime = Math.floor(Date.now() / 1000);

          if (payload.exp && payload.exp < currentTime) {
            localStorage.removeItem("auth_token");
            window.location.href = "/auth/login";
            return Promise.reject(new Error("Token expired"));
          }
          config.headers.Authorization = `Bearer ${token}`;
        } catch (err) {
          localStorage.removeItem("auth_token");
          window.location.href = "/auth/login";
          return Promise.reject(new Error("Invalid token"));
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if ((status === 401 || status === 403) && typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      window.location.href = "/auth/login";
    }

    return Promise.reject(error);
  }
);

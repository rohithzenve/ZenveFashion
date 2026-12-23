import axios from "axios";
import { API_CONFIG, API } from "../config/api";
import { tokenStorageKey, refreshTokenStorageKey } from "../utils/authStorage";

const httpClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

let refreshPromise = null;

const clearSession = () => {
  localStorage.removeItem(tokenStorageKey);
  localStorage.removeItem(refreshTokenStorageKey);
  localStorage.removeItem("authUser");
};

httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(tokenStorageKey);

    if (token && !config.skipAuth) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("API REQUEST ERROR:", error);
    return Promise.reject(error);
  },
);

// Response interceptor
httpClient.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const original = error.config;
    if (
      error.response?.status !== 401 ||
      !original ||
      original._retry ||
      original.url?.includes(API.auth.refresh) ||
      original.url?.includes(API.auth.login) ||
      original.url?.includes(API.auth.verifyLogin) ||
      original.url?.includes(API.auth.register)
    ) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem(refreshTokenStorageKey);

    if (!refreshToken) {
      clearSession();
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${API_CONFIG.BASE_URL}${API.auth.refresh}`,
            { refreshToken },
            { timeout: API_CONFIG.TIMEOUT },
          )
          .finally(() => {
            refreshPromise = null;
          });
      }

      const { data } = await refreshPromise;

      if (!data?.accessToken) {
        throw new Error("Refresh response did not contain accessToken");
      }

      localStorage.setItem(tokenStorageKey, data.accessToken);

      if (data.refreshToken) {
        localStorage.setItem(refreshTokenStorageKey, data.refreshToken);
      }

      original.headers = original.headers || {};
      original.headers.Authorization = `Bearer ${data.accessToken}`;

      return httpClient(original);
    } catch (refreshError) {
      clearSession();
      return Promise.reject(refreshError);
    }
  },
);

export const getApiError = (
  error,
  fallback = "Something went wrong. Please try again.",
) => {
  const data = error?.response?.data;

  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (data?.message) return data.message;

  if (data?.error) return data.error;

  if (data?.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(", ");
  }

  if (!error?.response) {
    return "Cannot connect to the server. Check the API URL and backend status.";
  }

  return fallback;
};

export default httpClient;

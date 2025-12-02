import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { auth } from "./firebase";

// API Gateway base URL
const API_BASE_URL =
  import.meta.env.VITE_API_GATEWAY_URL || "http://localhost:3001/api";

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config: AxiosRequestConfig) => {
    try {
      const user = auth.currentUser;
      if (user) {
        const token = await user.getIdToken();
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    } catch (error) {
      console.error("Error getting auth token:", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for token refresh and error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Force token refresh
        const user = auth.currentUser;
        if (user) {
          await user.getIdToken(true);
          const newToken = await user.getIdToken();

          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        // Redirect to login if token refresh fails
        window.location.href = "/auth/login";
        return Promise.reject(refreshError);
      }
    }

    // Handle other errors
    if (error.response?.status >= 500) {
      console.error("Server error:", error.response.data);
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const endpoints = {
  // Auth
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
  },

  // Campaigns
  campaigns: {
    list: "/campaigns",
    create: "/campaigns",
    get: (id: string) => `/campaigns/${id}`,
    update: (id: string) => `/campaigns/${id}`,
    delete: (id: string) => `/campaigns/${id}`,
    approve: (id: string) => `/campaigns/${id}/approve`,
    reject: (id: string) => `/campaigns/${id}/reject`,
    preview: (id: string) => `/campaigns/${id}/preview`,
  },

  // Media
  media: {
    upload: "/media/upload",
    list: "/media",
    get: (id: string) => `/media/${id}`,
    delete: (id: string) => `/media/${id}`,
    approve: (id: string) => `/media/${id}/approve`,
    reject: (id: string) => `/media/${id}/reject`,
  },

  // Analytics
  analytics: {
    dashboard: "/analytics/dashboard",
    campaigns: "/analytics/campaigns",
    impressions: "/analytics/impressions",
    clicks: "/analytics/clicks",
    revenue: "/analytics/revenue",
  },

  // Users
  users: {
    list: "/users",
    get: (id: string) => `/users/${id}`,
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
    freeze: (id: string) => `/users/${id}/freeze`,
    unfreeze: (id: string) => `/users/${id}/unfreeze`,
  },

  // Admin
  admin: {
    systemStatus: "/admin/system-status",
    auditLogs: "/admin/audit-logs",
    compliance: "/admin/compliance",
    monitoring: "/admin/monitoring",
    testing: "/admin/testing",
    utilities: "/admin/utilities",
  },

  // QR Codes
  qr: {
    generate: "/qr/generate",
    list: "/qr",
    get: (id: string) => `/qr/${id}`,
    delete: (id: string) => `/qr/${id}`,
  },
};

// API service functions
export const apiService = {
  // Generic CRUD operations
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    api.get<T>(url, config).then((response) => response.data),

  post: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    api.post<T>(url, data, config).then((response) => response.data),

  put: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    api.put<T>(url, data, config).then((response) => response.data),

  patch: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    api.patch<T>(url, data, config).then((response) => response.data),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    api.delete<T>(url, config).then((response) => response.data),

  // File upload
  upload: <T>(
    url: string,
    file: File,
    onProgress?: (progress: number) => void
  ) => {
    const formData = new FormData();
    formData.append("file", file);

    return api
      .post<T>(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onProgress(progress);
          }
        },
      })
      .then((response) => response.data);
  },
};

export default api;

import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import type { AuthResponse } from "./types";

const BASE_URL: string = "http://localhost:3200";

interface RetriableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const api = axios.create({ baseURL: BASE_URL, withCredentials: true });

let accessToken: string | null = null;
export const setAccessToken = (t: string | null): void => {
  accessToken = t;
};

let onAuthFailure: () => void = () => {};
export const setAuthFailureHandler = (fn: () => void): void => {
  onAuthFailure = fn;
};

// One shared in-flight refresh (also protects against StrictMode's double effect)
let refreshPromise: Promise<string> | null = null;
export const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<AuthResponse>(`${BASE_URL}/auth/refresh`, null, { withCredentials: true })
      .then(({ data }) => {
        setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

// Pulls the backend `msg` out of an axios error, with a fallback
export const getErrorMessage = (err: unknown, fallback: string): string => {
  if (axios.isAxiosError<{ msg?: string }>(err)) {
    return err.response?.data?.msg ?? fallback;
  }
  return fallback;
};

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined;
    if (!original) return Promise.reject(error);

    const isAuthRoute =
      original.url?.startsWith("/login") || original.url?.startsWith("/signup");

    if (error.response?.status !== 401 || original._retry || isAuthRoute) {
      return Promise.reject(error);
    }
    original._retry = true;

    try {
      const token = await refreshAccessToken();
      original.headers.Authorization = `Bearer ${token}`;
      return api(original);
    } catch (err) {
      setAccessToken(null);
      onAuthFailure();
      return Promise.reject(err);
    }
  }
);

export default api;
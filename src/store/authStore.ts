import { create } from "zustand";
import api, {
  refreshAccessToken,
  setAccessToken,
  setAuthFailureHandler,
} from "../api";
import type { AuthResponse, LoginPayload, SignupPayload } from "../types";

interface AuthState {
  isAuthed: boolean;
  loading: boolean;
  initAuth: () => Promise<void>;
  login: (credentials: LoginPayload) => Promise<void>;
  signup: (details: SignupPayload) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set) => ({
  isAuthed: false,
  loading: true,

  initAuth: async () => {
    try {
      await refreshAccessToken();
      set({ isAuthed: true });
    } catch {
      set({ isAuthed: false });
    } finally {
      set({ loading: false });
    }
  },

  login: async (credentials) => {
    const { data } = await api.post<AuthResponse>("/login", credentials);
    setAccessToken(data.accessToken);
    set({ isAuthed: true });
  },

  signup: async (details) => {
    const { data } = await api.post<AuthResponse>("/signup", details);
    setAccessToken(data.accessToken);
    set({ isAuthed: true });
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      console.error(e);
    }
    setAccessToken(null);
    set({ isAuthed: false });
  },
}));

setAuthFailureHandler(() => useAuthStore.setState({ isAuthed: false }));
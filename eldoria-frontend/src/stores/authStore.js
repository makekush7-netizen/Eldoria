import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';
import { loginUser, registerUser, getCurrentUser } from '../api';

// TOKEN IS STORED IN MEMORY ONLY — NOT localStorage.
// Reason: localStorage is accessible by any JS on the page (XSS risk).
// Memory-only tokens are cleared on page refresh (acceptable tradeoff for college-scale security).

const useAuthStore = create((set, get) => ({
  user: null,        // { id, email, name, role, xp, streak }
  token: null,       // JWT string — memory only
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await loginUser(email, password);
      const decoded = jwtDecode(data.access_token);
      set({
        token: data.access_token,
        user: data.user || {
          id: decoded.sub,
          email: decoded.email,
          name: decoded.name,
          role: decoded.role,
          xp: 0,
          streak: 0,
        },
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      return { success: true, role: decoded.role };
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Login failed' });
      return { success: false };
    }
  },

  register: async (name, email, password, role) => {
    set({ isLoading: true, error: null });
    try {
      await registerUser(name, email, password, role);
      set({ isLoading: false, error: null });
      return { success: true };
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Registration failed' });
      return { success: false };
    }
  },

  logout: () => {
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  refreshUser: async () => {
    try {
      const userData = await getCurrentUser();
      set((state) => ({ user: { ...state.user, ...userData } }));
    } catch {
      get().logout();
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;

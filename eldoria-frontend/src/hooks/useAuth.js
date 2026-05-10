import useAuthStore from '../stores/authStore';

export function useAuth() {
  const { user, token, isAuthenticated, isLoading, error, login, register, logout, refreshUser, clearError } =
    useAuthStore();
  return { user, token, isAuthenticated, isLoading, error, login, register, logout, refreshUser, clearError };
}

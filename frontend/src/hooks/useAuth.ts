import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/endpoints';
import { useAuthStore } from '../store/authStore';
import type { LoginCredentials } from '../types';

export const useLogin = () => {
  const { setUser, setToken, setIsLoading, setError, setAuthenticated } =
    useAuthStore();

  const mutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      setIsLoading(true);
      try {
        const response = await authApi.login(credentials);
        const { user, token } = response.data;

        localStorage.setItem('auth_token', token);
        localStorage.setItem('admin_user', JSON.stringify(user));

        setUser(user);
        setToken(token);
        setAuthenticated(true);
        setError(undefined);

        return { user, token };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Login failed';
        setError(errorMessage);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
  });

  return mutation;
};

export const useLogout = () => {
  const { logout: clearAuthStore } = useAuthStore();

  const mutation = useMutation({
    mutationFn: async () => {
      try {
        await authApi.logout();
      } catch (error) {
        console.error('Logout API failed, clearing local auth anyway', error);
      }
    },
    onSuccess: () => {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('admin_user');
      clearAuthStore();
    },
  });

  return mutation;
};

export const useCheckAuth = () => {
  const { user, token } = useAuthStore();

  const isAuthenticated = !!user && !!token;

  return {
    isAuthenticated,
    user,
    token,
  };
};

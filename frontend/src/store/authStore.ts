import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AdminUser, AuthState } from '../types';

interface AuthStore extends AuthState {
  setUser: (user: AdminUser | null) => void;
  setToken: (token: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error?: string) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: undefined,

      setUser: (user) => set({ user }),
      
      setToken: (token) => set({ token }),
      
      setIsLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      
      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: undefined,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

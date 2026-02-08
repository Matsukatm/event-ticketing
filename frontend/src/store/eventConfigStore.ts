import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EventConfig } from '../types';

interface EventConfigStore {
  eventConfig: EventConfig | null;
  isLoading: boolean;
  error?: string;
  setEventConfig: (config: EventConfig) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error?: string) => void;
  clear: () => void;
}

export const useEventConfigStore = create<EventConfigStore>()(
  persist(
    (set) => ({
      eventConfig: null,
      isLoading: false,
      error: undefined,

      setEventConfig: (config) => set({ eventConfig: config, error: undefined }),
      
      setIsLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      clear: () =>
        set({
          eventConfig: null,
          isLoading: false,
          error: undefined,
        }),
    }),
    {
      name: 'event-config-storage',
      partialize: (state) => ({
        eventConfig: state.eventConfig,
      }),
    }
  )
);

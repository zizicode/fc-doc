// src/store/useAuthStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Commission, Payment_request, Activities, Campus } from '../types';
import type { User } from '../types/users.type';
import type { Plan } from '../types/plans.type';

export interface data {
  users: User[] | null;
  plans: Plan[] | null;
  comissions: Commission[] | null;
  payments_request: Payment_request[] | null;
  activities: Activities[] | null;
  campus: Campus | null
}

interface AuthStore {
  user: Partial<User> | null;
  data: data | null;
  setUser: (user: User) => void;
  setData: (data: data) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,

      data: null,

      setUser: (user) => set({ user }),

      setData: (data) => set({data}),

      clearUser: () => {
        set({ user: null, data: null })
        localStorage.removeItem("auth-store");
      },
    }),
    {
      name: 'auth-store', // Clave en localStorage
    }
  )
);

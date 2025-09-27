import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserResponse } from '../types';

interface UserStore {
  data: UserResponse;
  setData: <K extends keyof UserResponse>(
    payload: { key: K; value: UserResponse[K] } | Partial<UserResponse>
  ) => void;
  clearData: () => void;
}

const initialState: UserResponse = {
  user: null,
  plans: [],
  commssions: [],
  payments: [],
  activities: [],
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      data: initialState,

      setData: (payload) => {
        if ('key' in payload) {
          const { key, value } = payload;
          set((state) => ({
            data: {
              ...state.data,
              [key]: value,
            },
          }));
        } else {
          set((state) => ({
            data: {
              ...state.data,
              ...payload,
            },
          }));
        }
      },

      clearData: () => {
        set(() => ({ data: initialState }));
      },
    }),
    {
      name: 'user-store',
    }
  )
);

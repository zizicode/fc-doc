import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ReactNode } from 'react';

interface ModalStore {
  isOpen: boolean;
  component: ReactNode | null;
  setOpen: (data: boolean) => void;
  setComponent: (node: ReactNode | null) => void;
  clearComponent: () => void;
}

export const useModalState = create<ModalStore>()(
  persist(
    (set) => ({
      isOpen: false,
      component: null, // no debería persistirse
      setOpen: (data) => set({ isOpen: data }),
      setComponent: (node) => set({ component: node }),
      clearComponent: () => set({ component: null }),
    }),
    {
      name: 'modal',
      partialize: (state) => ({ isOpen: state.isOpen }) // solo persistir isOpen si quieres
    }
  )
);

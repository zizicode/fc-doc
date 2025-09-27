import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarStore {
  isOpen: boolean; // true: abierto, false: cerrado
  isCollapsed: boolean; // true: colapsado en desktop

  open: () => void;
  close: () => void;
  toggle: () => void;

  collapse: () => void;
  expand: () => void;
  toggleCollapse: () => void;
}

export const useSidebarStore = create<SidebarStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      isCollapsed: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),

      collapse: () => set({ isCollapsed: true }),
      expand: () => set({ isCollapsed: false }),
      toggleCollapse: () => set({ isCollapsed: !get().isCollapsed }),
    }),
    {
      name: 'sidebar-store', // clave del localStorage
    }
  )
);

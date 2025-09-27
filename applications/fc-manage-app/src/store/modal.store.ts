import { create } from "zustand"

export enum ModalType {
  confirm = "confirm",
  plan = "plan",
  user = "user",
  activity = "activity",
  commission = "commission",
}

interface ModalState {
  isOpen: boolean
  type: ModalType | null
  id: string | null
  action?: () => void
  openModal: (type: ModalType, id: string, action?: () => void) => void
  closeModal: () => void
}

export const useModalStore = create<ModalState>((set, get) => ({
  isOpen: false,
  type: null,
  id: null,
  action: undefined,
  openModal: (type, id, action) => {
    const currentState = get()

    if (currentState.isOpen && currentState.type === type && currentState.id === id) {
      return
    }

    set({ isOpen: true, type, id, action })
  },
  closeModal: () => {
    const currentState = get()

    if (!currentState.isOpen) {
      return
    }

    set({ isOpen: false, type: null, id: null, action: undefined })
  },
}))

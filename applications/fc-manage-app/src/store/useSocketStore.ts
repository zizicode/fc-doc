import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WebsocketStore {
  websocket: WebSocket | null;
  setSocket: (socket: WebSocket) => void;
  clearSocket: () => void;
  closeSocket: () => void;
}

export const useWebsocketStore = create<WebsocketStore>()(
  persist(
    (set, get) => ({
      websocket: null,

      setSocket: (socket) => set({ websocket: socket }),

      clearSocket: () => set({ websocket: null }),

      closeSocket: () => {
        const socket = get().websocket;
        if (socket && socket.readyState === WebSocket.OPEN) {
          socket.close();
        }
        set({ websocket: null });
      },
    }),
    {
      name: 'socket-store',
    }
  )
);

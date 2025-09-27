import type { User } from "../types/users.type";
import { useAuthStore } from "../store/useAuthStore";
import showToast from "../utils/toast";
import { getSocket } from "../socket";

export const setStart = async (user: Partial<User> | null) => {
  if (!user) return; // Si no hay usuario, no hacemos nada

  const now = Date.now();
  const existingStart = localStorage.getItem("start");

  if (!existingStart) {
    // Si no existe, lo crea
    localStorage.setItem("start", now.toString());
    return;
  }

  const startTime = parseInt(existingStart, 10);
  const diff = now - startTime; // milisegundos transcurridos
  const oneHour = 60 * 60 * 1000; // 1 hora en ms

  if (diff >= oneHour) {
    localStorage.removeItem("start");
  
    setTimeout(() => {
      showToast.error("Sesión expirada");
      useAuthStore.getState().clearUser();
      getSocket().disconnect();
    }, 0);
  }
  
};

import { useEffect } from 'react';
import { socket } from '../socket';
import { useUserStore } from '../store';

export const useSocketConnection = () => {
  const user = useUserStore((state) => state.data.user);

  useEffect(() => {
    if (!user) return;

    // Conectar el socket
    socket.connect();

    // Emitir registro del usuario
    socket.emit('register', {
      userId: user.id,
      role: user.rol,
    });

    // Marcar en localStorage que la conexión está activa
    localStorage.setItem('websocket', 'true');

    // Listener para desconexión
    socket.on('disconnect', () => {
      localStorage.removeItem('websocket');
    });

    // Cleanup al desmontar
    return () => {
      socket.disconnect();
      localStorage.removeItem('websocket');
    };
  }, [user]);
};

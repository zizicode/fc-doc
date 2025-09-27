import { io, Socket } from "socket.io-client";
import registerUserEvents from "./events/user.events";
import type { User } from "../types/users.type";
import { setStart } from "../hooks/useSessionTimer";

let socket: Socket;

export function initSocketClient(user: Partial<User> | null) {
    if (!user || !user.id || !user.token) {
        console.error("Usuario inválido");
        return;
    }
    
    // Si ya hay conexión activa, no volver a conectar
    if (socket?.connected) {
        setStart(user);
        return socket;
    }

    socket = io("http://localhost:4000", {
        transports: ["websocket"]
    });

    socket.on("connect", () => {
        socket.emit("user:register", user);
        socket.emit("user:active", user.id);
    });

    socket.on("connect_error", (err) => {
        console.error("Error de conexión:", err.message);
    });

    registerUserEvents(socket);

    return socket;
}


export function getSocket() {
    if (!socket) throw new Error("Socket no inicializado");
    return socket;
}

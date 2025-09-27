import { Socket } from "socket.io-client";
import { useAuthStore } from "../../store/useAuthStore";
// import { useModalState } from "../../store/useModalState";

export default function registerUserEvents(socket: Socket) {
  socket.on("get:data", (data) => {
    useAuthStore.getState().setData(data);
    // useModalState.getState().setOpen(false);
    // useModalState.getState().clearComponent();
  });

  socket.on("user:connected", (data) => {
    useAuthStore.getState().setData(data);
  });

  socket.on("user:notify", (data) => {
    console.log(data);
  });
}

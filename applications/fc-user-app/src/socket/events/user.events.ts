import { Socket } from "socket.io-client";

export default function registerUserEvents(socket: Socket) {
  socket.on("user:connected", (data) => {
    console.log(data);
  });
  socket.on("user:msg", (data) => {
    console.log(data);
  });
}

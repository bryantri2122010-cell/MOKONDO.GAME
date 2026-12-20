
import { getSocket } from "./socketClient.js";

export function setupOnlineStatus(callback) {
  const socket = getSocket();

  if (!socket) return false;

  const update = status => {
    if (typeof callback === "function") {
      callback(status);
    }
  };

  socket.on("connect", () => update("ONLINE"));
  socket.on("disconnect", () => update("OFFLINE"));
  socket.on("connect_error", () => update("ERROR"));

  update(socket.connected ? "ONLINE" : "OFFLINE");

  return true;
}

export function getOnlineStatus() {
  const socket = getSocket();

  if (!socket) return "OFFLINE";

  return socket.connected ? "ONLINE" : "OFFLINE";
}

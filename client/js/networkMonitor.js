
import { getSocket } from "./socketClient.js";
import { getLatency } from "./networkLatency.js";

export function getNetworkReport() {
  const socket = getSocket();

  return {
    connected: Boolean(socket?.connected),
    socketId: socket?.id || null,
    latency: getLatency(),
    online: typeof navigator !== "undefined"
      ? navigator.onLine
      : false,
    timestamp: Date.now()
  };
}

export function watchNetwork(callback) {
  if (typeof callback !== "function") return;

  const update = () => callback(getNetworkReport());

  window.addEventListener("online", update);
  window.addEventListener("offline", update);

  const socket = getSocket();

  socket?.on("connect", update);
  socket?.on("disconnect", update);

  update();

  return () => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);

    socket?.off("connect", update);
    socket?.off("disconnect", update);
  };
}

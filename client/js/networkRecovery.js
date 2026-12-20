
import { getSocket } from "./socketClient.js";

let reconnecting = false;

export function setupNetworkRecovery(callbacks = {}) {
  const socket = getSocket();

  if (!socket) return false;

  socket.on("disconnect", reason => {
    reconnecting = true;
    callbacks.onDisconnect?.(reason);
  });

  socket.on("reconnect_attempt", attempt => {
    callbacks.onAttempt?.(attempt);
  });

  socket.on("connect", () => {
    reconnecting = false;
    callbacks.onRecovered?.();
  });

  socket.on("connect_error", error => {
    callbacks.onError?.(error.message);
  });

  return true;
}

export function isRecoveringNetwork() {
  return reconnecting;
}

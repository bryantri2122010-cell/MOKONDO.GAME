
import { getSocket } from "./socketClient.js";

let syncInterval = null;

export function sendPlayerPosition(position) {
  const socket = getSocket();

  if (!socket?.connected || !position) return false;

  socket.emit("PLAYER_MOVE", {
    x: Number(position.x) || 0,
    y: Number(position.y) || 0,
    direction: position.direction || "down"
  });

  return true;
}

export function setupPlayerSync(callback) {
  const socket = getSocket();

  if (!socket) return false;

  socket.on("PLAYER_MOVED", data => {
    if (typeof callback === "function") {
      callback(data);
    }
  });

  return true;
}

export function startPlayerSync(getPosition, delay = 100) {
  stopPlayerSync();

  syncInterval = setInterval(() => {
    const position = getPosition?.();
    if (position) sendPlayerPosition(position);
  }, Math.max(50, delay));
}

export function stopPlayerSync() {
  if (syncInterval !== null) {
    clearInterval(syncInterval);
    syncInterval = null;
  }
}

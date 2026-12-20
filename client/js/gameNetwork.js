
import { getSocket } from "./socketClient.js";

export function sendGameAction(action, data = {}) {
  const socket = getSocket();

  if (!socket?.connected) return false;

  const allowedActions = [
    "PLAYER_ATTACK",
    "PLAYER_SKILL",
    "PLAYER_INTERACT",
    "PLAYER_PICKUP",
    "PLAYER_MOVE"
  ];

  if (!allowedActions.includes(action)) return false;

  socket.emit("GAME_ACTION", {
    action,
    data,
    timestamp: Date.now()
  });

  return true;
}

export function setupGameNetwork(callback) {
  const socket = getSocket();

  if (!socket) return false;

  socket.on("GAME_ACTION", data => {
    if (typeof callback === "function") {
      callback(data);
    }
  });

  return true;
}

export function removeGameNetwork() {
  const socket = getSocket();

  if (socket) {
    socket.off("GAME_ACTION");
  }
}

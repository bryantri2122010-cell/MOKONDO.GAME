
import { getSocket } from "./socketClient.js";

export function setupRoomEvents(callbacks = {}) {
  const socket = getSocket();

  if (!socket) {
    console.error("Socket belum tersedia");
    return false;
  }

  socket.on("ROOM_JOINED", data => {
    callbacks.onJoined?.(data);
  });

  socket.on("ROOM_LEFT", data => {
    callbacks.onLeft?.(data);
  });

  socket.on("ROOM_ERROR", data => {
    callbacks.onError?.(data);
  });

  socket.on("ROOM_PLAYERS", data => {
    callbacks.onPlayers?.(data);
  });

  socket.on("ROOM_PLAYER_JOINED", data => {
    callbacks.onPlayerJoined?.(data);
  });

  socket.on("ROOM_PLAYER_LEFT", data => {
    callbacks.onPlayerLeft?.(data);
  });

  return true;
}

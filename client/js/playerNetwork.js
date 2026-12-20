
import { getSocket } from "./socketClient.js";
import {
  updateRemotePlayer,
  removeRemotePlayer,
  clearRemotePlayers
} from "./playerRemote.js";

import {
  setPlayerTarget
} from "./playerInterpolation.js";

export function setupPlayerNetwork() {
  const socket = getSocket();

  if (!socket) {
    console.error("Socket belum tersedia");
    return false;
  }

  socket.on("PLAYER_MOVED", data => {
    if (!data || !data.id) return;

    updateRemotePlayer(data);

    setPlayerTarget(data.id, {
      x: data.x,
      y: data.y
    });
  });

  socket.on("PLAYER_LEFT", data => {
    const playerId = data?.id || data;
    if (playerId) removeRemotePlayer(playerId);
  });

  socket.on("ROOM_LEFT", () => {
    clearRemotePlayers();
  });

  return true;
}

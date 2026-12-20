
import { getSocket } from "./socketClient.js";

let currentVoiceRoom = null;

export function joinVoiceRoom(roomId) {
  const socket = getSocket();

  if (!socket?.connected || !roomId) return false;

  socket.emit("VOICE_JOIN", { roomId });
  currentVoiceRoom = roomId;

  return true;
}

export function leaveVoiceRoom() {
  const socket = getSocket();

  if (!socket?.connected || !currentVoiceRoom) return false;

  socket.emit("VOICE_LEAVE", {
    roomId: currentVoiceRoom
  });

  currentVoiceRoom = null;
  return true;
}

export function getCurrentVoiceRoom() {
  return currentVoiceRoom;
}

export function isInVoiceRoom() {
  return currentVoiceRoom !== null;
}

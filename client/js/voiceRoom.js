 
import { getSocket } from "./socketClient.js";

let currentVoiceRoom = null;

export function joinVoiceRoom(roomId) {
  const socket = getSocket();

  if (!socket?.connected || !roomId) return false;
  if (currentVoiceRoom !== null) return false;

  socket.emit("VOICE_JOIN", { roomId });

  currentVoiceRoom = roomId;

  return true;
}

export function leaveVoiceRoom() {
  const socket = getSocket();

  if (!currentVoiceRoom) return false;

  if (socket?.connected) {
    socket.emit("VOICE_LEAVE");
  }

  currentVoiceRoom = null;

  return true;
}

export function getCurrentVoiceRoom() {
  return currentVoiceRoom;
}

export function isInVoiceRoom() {
  return currentVoiceRoom !== null;
}

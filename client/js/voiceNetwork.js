 
import { getSocket } from "./socketClient.js";
import {
  setupVoiceEvents,
  closeAllVoiceConnections
} from "./voiceConnection.js";

let initialized = false;

export function setupVoiceNetwork() {
  const socket = getSocket();

  if (!socket?.connected) return false;
  if (initialized) return true;

  setupVoiceEvents(socket);

  socket.on("disconnect", () => {
    closeAllVoiceConnections();
    initialized = false;
  });

  initialized = true;
  return true;
}

export function stopVoiceNetwork() {
  closeAllVoiceConnections();
  initialized = false;
}

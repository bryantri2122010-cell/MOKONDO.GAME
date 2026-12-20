
import { stopMicrophone } from "./voiceChat.js";
import { closeAllVoiceConnections } from "./voiceConnection.js";
import { leaveVoiceRoom } from "./voiceRoom.js";

export function cleanupVoice() {
  try {
    leaveVoiceRoom();
  } catch (error) {
    console.warn("Gagal keluar voice room:", error);
  }

  try {
    closeAllVoiceConnections();
  } catch (error) {
    console.warn("Gagal menutup koneksi suara:", error);
  }

  try {
    stopMicrophone();
  } catch (error) {
    console.warn("Gagal mematikan mikrofon:", error);
  }
}

export function setupVoiceCleanup() {
  window.addEventListener("pagehide", cleanupVoice);
}

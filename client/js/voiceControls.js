
import {
  startMicrophone,
  toggleMicrophone,
  stopMicrophone
} from "./voiceChat.js";

export async function enableVoice() {
  return await startMicrophone();
}

export function muteVoice() {
  return toggleMicrophone();
}

export function disableVoice() {
  stopMicrophone();
}

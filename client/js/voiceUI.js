
import {
  enableVoice,
  muteVoice,
  disableVoice
} from "./voiceControls.js";

export function createVoiceUI(container) {
  if (!container) return;

  const button = document.createElement("button");

  button.className = "voice-button";
  button.textContent = "🎙️";
  button.type = "button";

  let active = false;

  button.onclick = async () => {
    if (!active) {
      const success = await enableVoice();

      if (!success) {
        button.textContent = "❌";
        return;
      }

      active = true;
      button.textContent = "🎙️";
      button.classList.remove("muted");
      return;
    }

    const enabled = muteVoice();

    button.textContent = enabled ? "🎙️" : "🔇";
    button.classList.toggle("muted", !enabled);
  };

  container.appendChild(button);

  return {
    destroy() {
      disableVoice();
      button.remove();
    }
  };
}

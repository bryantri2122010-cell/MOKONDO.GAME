
export function showVoiceIndicator(container, playerName) {
  if (!container) return;

  const indicator = document.createElement("div");

  indicator.textContent = "🎙️ " +
    String(playerName).slice(0, 20) +
    " sedang berbicara";

  indicator.className = "voice-indicator";

  container.appendChild(indicator);

  return indicator;
}

export function removeVoiceIndicator(indicator) {
  indicator?.remove();
}

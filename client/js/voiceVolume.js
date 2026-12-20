
const volumes = new Map();

export function setPlayerVolume(playerId, volume) {
  const audio = document.getElementById("voice-" + playerId);

  if (!audio) return false;

  const value = Math.max(0, Math.min(1, Number(volume)));

  audio.volume = value;
  volumes.set(playerId, value);

  return true;
}

export function getPlayerVolume(playerId) {
  return volumes.get(playerId) ?? 1;
}

export function mutePlayer(playerId) {
  const audio = document.getElementById("voice-" + playerId);

  if (!audio) return false;

  audio.muted = true;
  return true;
}

export function unmutePlayer(playerId) {
  const audio = document.getElementById("voice-" + playerId);

  if (!audio) return false;

  audio.muted = false;
  return true;
}

export function muteAllPlayers() {
  document.querySelectorAll('audio[id^="voice-"]').forEach(audio => {
    audio.muted = true;
  });
}

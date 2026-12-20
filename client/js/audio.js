let audioContext = null;
let enabled = true;

export function setAudioEnabled(value) {
  enabled = Boolean(value);
}

export function playSound(frequency = 500) {
  if (!enabled) return;

  try {
    audioContext ??= new (
      window.AudioContext ||
      window.webkitAudioContext
    )();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.value = 0.08;

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.2
    );

    oscillator.stop(audioContext.currentTime + 0.2);
  } catch (error) {
    console.warn("Audio tidak tersedia", error);
  }
}


import { getMicrophoneStream } from "./voiceChat.js";

let audioContext = null;
let analyser = null;
let animationFrame = null;

export function startVoiceActivity(callback) {
  const stream = getMicrophoneStream();

  if (!stream) {
    return false;
  }

  stopVoiceActivity();

  audioContext = new AudioContext();
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 256;

  const source = audioContext.createMediaStreamSource(stream);
  source.connect(analyser);

  const data = new Uint8Array(analyser.frequencyBinCount);

  function checkLevel() {
    analyser.getByteFrequencyData(data);

    const average =
      data.reduce((sum, value) => sum + value, 0) / data.length;

    callback?.(average > 15);

    animationFrame = requestAnimationFrame(checkLevel);
  }

  checkLevel();
  return true;
}

export function stopVoiceActivity() {
  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }

  analyser = null;
}

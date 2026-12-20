 
let localStream = null;
let microphoneEnabled = false;

export async function startMicrophone() {
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Browser tidak mendukung microphone");
    }

    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
      localStream = null;
    }

    localStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      },
      video: false
    });

    microphoneEnabled = true;

    return true;
  } catch (error) {
    console.error("Microphone gagal:", error);
    microphoneEnabled = false;
    return false;
  }
}

export function toggleMicrophone() {
  if (!localStream) return false;

  microphoneEnabled = !microphoneEnabled;

  localStream.getAudioTracks().forEach(track => {
    track.enabled = microphoneEnabled;
  });

  return microphoneEnabled;
}

export function stopMicrophone() {
  if (localStream) {
    localStream.getTracks().forEach(track => track.stop());
    localStream = null;
  }

  microphoneEnabled = false;
}

export function getMicrophoneStatus() {
  return microphoneEnabled;
}

export function getMicrophoneStream() {
  return localStream;
}

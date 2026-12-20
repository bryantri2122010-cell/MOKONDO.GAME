
export async function requestMicrophonePermission() {
  if (!navigator.mediaDevices?.getUserMedia) {
    return {
      success: false,
      message: "Browser tidak mendukung akses mikrofon."
    };
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });

    stream.getTracks().forEach(track => track.stop());

    return {
      success: true,
      message: "Izin mikrofon berhasil diberikan."
    };
  } catch (error) {
    return {
      success: false,
      message: "Izin mikrofon ditolak atau mikrofon tidak tersedia."
    };
  }
}

export function isMicrophoneSupported() {
  return Boolean(
    navigator.mediaDevices?.getUserMedia
  );
}

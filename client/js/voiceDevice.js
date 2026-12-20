
export async function getMicrophoneDevices() {
  if (!navigator.mediaDevices?.enumerateDevices) {
    return [];
  }

  try {
    const devices = await navigator.mediaDevices.enumerateDevices();

    return devices
      .filter(device => device.kind === "audioinput")
      .map((device, index) => ({
        id: device.deviceId,
        name: device.label || `Mikrofon ${index + 1}`
      }));
  } catch (error) {
    console.error("Gagal membaca perangkat:", error);
    return [];
  }
}

export async function selectMicrophone(deviceId) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("Mikrofon tidak didukung");
  }

  return navigator.mediaDevices.getUserMedia({
    audio: {
      deviceId: { exact: deviceId }
    }
  });
}

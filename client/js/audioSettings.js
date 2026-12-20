
const AUDIO_KEY = "mokondo_audio_settings";

const defaults = {
  master: 80,
  music: 60,
  effects: 80,
  voice: 100
};

export function getAudioSettings() {
  try {
    return {
      ...defaults,
      ...JSON.parse(
        localStorage.getItem(AUDIO_KEY) || "{}"
      )
    };
  } catch {
    return { ...defaults };
  }
}

export function saveAudioSettings(settings) {
  const clean = {};

  for (const key of Object.keys(defaults)) {
    const value = Number(settings[key]);

    clean[key] = Number.isFinite(value)
      ? Math.max(0, Math.min(100, value))
      : defaults[key];
  }

  localStorage.setItem(
    AUDIO_KEY,
    JSON.stringify(clean)
  );
}

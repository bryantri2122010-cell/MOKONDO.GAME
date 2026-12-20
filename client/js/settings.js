
const defaults = {
  music: true,
  effects: true,
  quality: "high"
};

export function getSettings() {
  try {
    return {
      ...defaults,
      ...JSON.parse(
        localStorage.getItem("mokondo_settings") || "{}"
      )
    };
  } catch {
    return { ...defaults };
  }
}

export function updateSettings(changes) {
  const settings = {
    ...getSettings(),
    ...changes
  };

  localStorage.setItem(
    "mokondo_settings",
    JSON.stringify(settings)
  );

  return settings;
}

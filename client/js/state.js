
import { CONFIG } from "./config.js";

const saved = JSON.parse(
  localStorage.getItem("mokondo_save") || "{}"
);

export const state = {
  diamonds: Number.isFinite(saved.diamonds)
    ? saved.diamonds : CONFIG.startingDiamonds,

  level: Number.isFinite(saved.level)
    ? saved.level : CONFIG.startingLevel,

  music: true
};

export function saveState() {
  localStorage.setItem(
    "mokondo_save",
    JSON.stringify({
      diamonds: state.diamonds,
      level: state.level
    })
  );
}

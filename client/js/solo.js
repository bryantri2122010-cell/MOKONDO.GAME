
import { saveGame, loadGame } from "./save.js";

const SOLO_KEY = "mokondo_solo_save";

export function saveSolo(data) {
  localStorage.setItem(SOLO_KEY, JSON.stringify(data));
}

export function loadSolo() {
  try {
    return JSON.parse(
      localStorage.getItem(SOLO_KEY) || "null"
    );
  } catch {
    return null;
  }
}

export function startSolo() {
  const saved = loadSolo();

  if (saved) return saved;

  const initial = {
    level: 1,
    diamonds: 0,
    map: "Hutan Mokondo"
  };

  saveSolo(initial);
  return initial;
}

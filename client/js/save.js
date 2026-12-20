
const SAVE_KEY = "mokondo_game_save";

export function saveGame(data) {
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify(data)
  );
}

export function loadGame() {
  try {
    return JSON.parse(
      localStorage.getItem(SAVE_KEY) || "null"
    );
  } catch {
    return null;
  }
}

export function resetGame() {
  localStorage.removeItem(SAVE_KEY);
}

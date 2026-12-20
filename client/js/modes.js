 
export const GAME_MODES = {
  SOLO: "solo",
  MULTIPLAYER: "multiplayer"
};

export let currentMode = GAME_MODES.SOLO;

export function setMode(mode) {
  if (!Object.values(GAME_MODES).includes(mode)) {
    return false;
  }

  currentMode = mode;
  return true;
}

export function getMode() {
  return currentMode;
}

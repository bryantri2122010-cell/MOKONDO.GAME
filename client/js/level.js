
export function getRequiredDiamonds(level) {
  return level * 10;
}

export function canLevelUp(state) {
  return state.diamonds >= getRequiredDiamonds(state.level);
}

export function levelUp(state) {
  if (!canLevelUp(state)) return false;

  state.diamonds -= getRequiredDiamonds(state.level);
  state.level++;

  return true;
}

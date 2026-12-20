 
let paused = false;

export function setPaused(value) {
  paused = Boolean(value);
}

export function togglePause() {
  paused = !paused;
  return paused;
}

export function isPaused() {
  return paused;
}

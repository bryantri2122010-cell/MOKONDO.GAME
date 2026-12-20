
const cooldowns = new Map();

export function startCooldown(name, duration) {
  cooldowns.set(name, Date.now() + duration);
}

export function isReady(name) {
  return !cooldowns.has(name) ||
    Date.now() >= cooldowns.get(name);
}

export function getCooldown(name) {
  return Math.max(
    0,
    (cooldowns.get(name) || 0) - Date.now()
  );
}

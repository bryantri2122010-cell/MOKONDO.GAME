
export const health = {
  current: 100,
  maximum: 100
};

export function takeDamage(amount) {
  health.current = Math.max(0, health.current - amount);
}

export function heal(amount) {
  health.current = Math.min(
    health.maximum,
    health.current + amount
  );
}

export function isAlive() {
  return health.current > 0;
}


const targets = new Map();

export function setPlayerTarget(playerId, position) {
  if (!playerId || !position) return;

  const current = targets.get(playerId) || {
    x: Number(position.x) || 0,
    y: Number(position.y) || 0
  };

  targets.set(playerId, {
    currentX: current.currentX ?? current.x,
    currentY: current.currentY ?? current.y,
    targetX: Number(position.x) || 0,
    targetY: Number(position.y) || 0
  });
}

export function updatePlayerInterpolation(speed = 0.2) {
  for (const player of targets.values()) {
    player.currentX += (player.targetX - player.currentX) * speed;
    player.currentY += (player.targetY - player.currentY) * speed;
  }
}

export function getInterpolatedPosition(playerId) {
  const player = targets.get(playerId);
  if (!player) return null;

  return {
    x: player.currentX,
    y: player.currentY
  };
}

export function removeInterpolatedPlayer(playerId) {
  targets.delete(playerId);
}

export function clearInterpolation() {
  targets.clear();
}

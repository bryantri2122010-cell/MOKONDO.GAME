
const remotePlayers = new Map();

export function updateRemotePlayer(data) {
  if (!data || !data.id) return;

  remotePlayers.set(data.id, {
    id: data.id,
    name: data.name || "Pemain",
    x: Number(data.x) || 0,
    y: Number(data.y) || 0,
    direction: data.direction || "down"
  });
}

export function removeRemotePlayer(playerId) {
  remotePlayers.delete(playerId);
}

export function getRemotePlayers() {
  return Array.from(remotePlayers.values());
}

export function clearRemotePlayers() {
  remotePlayers.clear();
}

export function drawRemotePlayers(ctx, camera = { x: 0, y: 0 }) {
  if (!ctx) return;

  for (const player of remotePlayers.values()) {
    const x = player.x - camera.x;
    const y = player.y - camera.y;

    ctx.fillStyle = "#42d9ff";
    ctx.fillRect(x - 12, y - 12, 24, 24);

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(player.name, x, y - 20);
  }
}

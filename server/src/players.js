
const players = new Map();

function addPlayer(id, name) {
  players.set(id, {
    id,
    name: String(name || "Petualang").slice(0, 20),
    x: 100,
    y: 100,
    level: 1,
    health: 100
  });
}

function removePlayer(id) {
  players.delete(id);
}

function getPlayers() {
  return Array.from(players.values());
}

function updatePlayer(id, position) {
  const player = players.get(id);
  if (!player || !position) return false;

  if (
    Number.isFinite(position.x) &&
    Number.isFinite(position.y)
  ) {
    player.x = Math.max(0, Math.min(5000, position.x));
    player.y = Math.max(0, Math.min(5000, position.y));
    return true;
  }

  return false;
}

module.exports = {
  players,
  addPlayer,
  removePlayer,
  getPlayers,
  updatePlayer
};

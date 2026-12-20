
let gameState = {
  players: {},
  enemies: [],
  items: [],
  updatedAt: 0
};

export function updateGameState(data) {
  if (!data || typeof data !== "object") return false;

  if (data.players && typeof data.players === "object") {
    gameState.players = data.players;
  }

  if (Array.isArray(data.enemies)) {
    gameState.enemies = data.enemies;
  }

  if (Array.isArray(data.items)) {
    gameState.items = data.items;
  }

  gameState.updatedAt = Date.now();

  return true;
}

export function getGameState() {
  return structuredClone(gameState);
}

export function resetGameState() {
  gameState = {
    players: {},
    enemies: [],
    items: [],
    updatedAt: 0
  };
}

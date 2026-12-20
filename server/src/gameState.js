
const gameStates = new Map();

function getRoomState(roomId) {
  if (!gameStates.has(roomId)) {
    gameStates.set(roomId, {
      players: {},
      enemies: [],
      items: [],
      updatedAt: Date.now()
    });
  }

  return gameStates.get(roomId);
}

function updatePlayerState(roomId, playerId, position) {
  if (!roomId || !playerId || !position) return false;

  const state = getRoomState(roomId);

  state.players[playerId] = {
    x: Number(position.x) || 0,
    y: Number(position.y) || 0,
    direction: position.direction || "down"
  };

  state.updatedAt = Date.now();

  return true;
}

function removePlayerState(roomId, playerId) {
  const state = gameStates.get(roomId);

  if (!state) return;

  delete state.players[playerId];

  if (Object.keys(state.players).length === 0) {
    gameStates.delete(roomId);
  }
}

function getPublicRoomState(roomId) {
  return structuredClone(getRoomState(roomId));
}

module.exports = {
  getRoomState,
  updatePlayerState,
  removePlayerState,
  getPublicRoomState
};

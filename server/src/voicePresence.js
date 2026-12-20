
const voicePlayers = new Map();

function addVoicePlayer(roomId, playerId, playerName = "Pemain") {
  if (!roomId || !playerId) return false;

  if (!voicePlayers.has(roomId)) {
    voicePlayers.set(roomId, new Map());
  }

  voicePlayers.get(roomId).set(playerId, {
    id: playerId,
    name: String(playerName).slice(0, 20),
    joinedAt: Date.now()
  });

  return true;
}

function removeVoicePlayer(roomId, playerId) {
  const room = voicePlayers.get(roomId);

  if (!room) return;

  room.delete(playerId);

  if (room.size === 0) {
    voicePlayers.delete(roomId);
  }
}

function getVoicePlayers(roomId) {
  const room = voicePlayers.get(roomId);

  return room ? Array.from(room.values()) : [];
}

function clearVoicePlayers(roomId) {
  voicePlayers.delete(roomId);
}

module.exports = {
  addVoicePlayer,
  removeVoicePlayer,
  getVoicePlayers,
  clearVoicePlayers
};

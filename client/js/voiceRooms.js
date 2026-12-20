
const voiceRooms = new Map();

function joinVoiceRoom(roomId, playerId) {
  if (!voiceRooms.has(roomId)) {
    voiceRooms.set(roomId, new Set());
  }

  voiceRooms.get(roomId).add(playerId);
  return true;
}

function leaveVoiceRoom(roomId, playerId) {
  const room = voiceRooms.get(roomId);

  if (!room) return false;

  room.delete(playerId);

  if (room.size === 0) {
    voiceRooms.delete(roomId);
  }

  return true;
}

function getVoicePlayers(roomId) {
  return [...(voiceRooms.get(roomId) || [])];
}

module.exports = {
  joinVoiceRoom,
  leaveVoiceRoom,
  getVoicePlayers
};

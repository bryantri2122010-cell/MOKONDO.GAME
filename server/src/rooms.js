
const rooms = new Map();

function createRoom(id, owner) {
  if (rooms.has(id)) return false;

  rooms.set(id, {
    id,
    owner,
    players: [owner],
    createdAt: Date.now()
  });

  return true;
}

function joinRoom(id, player) {
  const room = rooms.get(id);

  if (!room || room.players.length >= 8) {
    return false;
  }

  if (!room.players.includes(player)) {
    room.players.push(player);
  }

  return true;
}

function leaveRoom(id, player) {
  const room = rooms.get(id);
  if (!room) return false;

  room.players = room.players.filter(p => p !== player);

  if (room.players.length === 0) {
    rooms.delete(id);
  }

  return true;
}

module.exports = {
  rooms,
  createRoom,
  joinRoom,
  leaveRoom
};

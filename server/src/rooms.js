
const rooms = new Map();

const MAX_PLAYERS = 8;

function cleanId(value) {
  if (typeof value !== "string") return null;

  const id = value.trim();

  if (!id || id.length > 30) return null;
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) return null;

  return id;
}

function createRoom(id, owner) {
  id = cleanId(id);
  owner = cleanId(owner);

  if (!id || !owner) return false;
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
  id = cleanId(id);
  player = cleanId(player);

  if (!id || !player) return false;

  const room = rooms.get(id);

  if (!room) return false;

  if (room.players.includes(player)) {
    return true;
  }

  if (room.players.length >= MAX_PLAYERS) {
    return false;
  }

  room.players.push(player);

  return true;
}

function leaveRoom(id, player) {
  id = cleanId(id);
  player = cleanId(player);

  if (!id || !player) return false;

  const room = rooms.get(id);

  if (!room) return false;

  room.players = room.players.filter(p => p !== player);

  if (room.players.length === 0) {
    rooms.delete(id);
  } else if (room.owner === player) {
    room.owner = room.players[0];
  }

  return true;
}

function getRoom(id) {
  id = cleanId(id);

  if (!id) return null;

  const room = rooms.get(id);

  if (!room) return null;

  return {
    id: room.id,
    owner: room.owner,
    players: [...room.players],
    createdAt: room.createdAt
  };
}

module.exports = {
  rooms,
  createRoom,
  joinRoom,
  leaveRoom,
  getRoom
};

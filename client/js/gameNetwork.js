
const players = new Map();

function cleanPosition(position) {
  const x = Number(position?.x);
  const y = Number(position?.y);

  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return null;
  }

  if (Math.abs(x) > 100000 || Math.abs(y) > 100000) {
    return null;
  }

  return {
    x,
    y,
    direction: String(position.direction || "down").slice(0, 10)
  };
}

function setupGameNetwork(io, socket) {
  socket.on("PLAYER_MOVE", data => {
    const roomId = socket.data.roomId;
    if (!roomId) return;

    const position = cleanPosition(data);

    if (!position) return;

    players.set(socket.id, {
      id: socket.id,
      ...position
    });

    socket.to(roomId).emit("PLAYER_MOVED", {
      id: socket.id,
      ...position
    });
  });

  socket.on("disconnect", () => {
    const roomId = socket.data.roomId;

    players.delete(socket.id);

    if (roomId) {
      socket.to(roomId).emit("PLAYER_LEFT", {
        id: socket.id
      });
    }
  });
}

module.exports = { setupGameNetwork };

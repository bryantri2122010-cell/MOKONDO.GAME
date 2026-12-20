
const { updatePlayer, getPlayers } = require("./players");

function setupGameSync(io, socket) {
  socket.on("PLAYER_MOVE", data => {
    if (!data || !data.position) return;

    if (!socket.data.roomId) return;

    const updated = updatePlayer(
      socket.id,
      data.position
    );

    if (!updated) return;

    socket.to(socket.data.roomId).emit("WORLD_UPDATE", {
      players: getPlayers().filter(
        player => socket.rooms.has(socket.data.roomId)
      )
    });
  });
}

module.exports = { setupGameSync };

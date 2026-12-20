const {
  createRoom,
  joinRoom,
  leaveRoom,
  rooms
} = require("./rooms");

function setupSocket(io) {
  io.on("connection", socket => {
    console.log("Pemain masuk:", socket.id);

    socket.on("CREATE_ROOM", roomId => {
      const success = createRoom(roomId, socket.id);

      if (!success) {
        socket.emit("ROOM_ERROR", "Room sudah ada");
        return;
      }

      socket.join(roomId);
      socket.emit("ROOM_CREATED", { roomId });
    });

    socket.on("JOIN_ROOM", roomId => {
      const success = joinRoom(roomId, socket.id);

      if (!success) {
        socket.emit("ROOM_ERROR", "Room tidak tersedia");
        return;
      }

      socket.join(roomId);
      socket.to(roomId).emit("PLAYER_JOINED", socket.id);
      socket.emit("ROOM_JOINED", { roomId });
    });

    socket.on("LEAVE_ROOM", roomId => {
      leaveRoom(roomId, socket.id);
      socket.leave(roomId);
      socket.to(roomId).emit("PLAYER_LEFT", socket.id);
    });

    socket.on("disconnect", () => {
      for (const [roomId, room] of rooms) {
        if (room.players.includes(socket.id)) {
          leaveRoom(roomId, socket.id);
          socket.to(roomId).emit("PLAYER_LEFT", socket.id);
        }
      }

      console.log("Pemain keluar:", socket.id);
    });
  });
}

module.exports = { setupSocket };


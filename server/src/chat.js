
function setupChat(io, socket) {
  socket.on("CHAT", data => {
    if (!data || typeof data.message !== "string") return;

    const message = data.message.trim().slice(0, 200);
    if (!message) return;

    const roomId = data.roomId;
    if (!roomId || !socket.rooms.has(roomId)) return;

    io.to(roomId).emit("CHAT", {
      sender: socket.id,
      message,
      time: Date.now()
    });
  });
}

module.exports = { setupChat };

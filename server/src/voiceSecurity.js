
function setupVoiceSecurity(io, socket) {
  socket.on("VOICE_JOIN", data => {
    const gameRoom = socket.data.roomId;
    const voiceRoom = data?.roomId;

    if (!gameRoom || !voiceRoom) return;
    if (gameRoom !== voiceRoom) return;

    const voiceChannel = "voice:" + gameRoom;

    if (socket.data.voiceRoom === gameRoom) return;

    if (socket.data.voiceRoom) {
      socket.leave("voice:" + socket.data.voiceRoom);
    }

    const existingPlayers = Array.from(
      io.sockets.sockets.values()
    )
      .filter(player =>
        player.id !== socket.id &&
        player.data.voiceRoom === gameRoom
      )
      .map(player => player.id);

    socket.join(voiceChannel);
    socket.data.voiceRoom = gameRoom;

    socket.emit("VOICE_PLAYERS", existingPlayers);

    socket.to(voiceChannel).emit(
      "VOICE_PLAYER_JOINED",
      socket.id
    );
  });

  socket.on("VOICE_LEAVE", () => {
    const voiceRoom = socket.data.voiceRoom;

    if (!voiceRoom) return;

    const voiceChannel = "voice:" + voiceRoom;

    socket.to(voiceChannel).emit(
      "VOICE_PLAYER_LEFT",
      socket.id
    );

    socket.leave(voiceChannel);
    socket.data.voiceRoom = null;
  });

  socket.on("disconnect", () => {
    const voiceRoom = socket.data.voiceRoom;

    if (!voiceRoom) return;

    socket.to("voice:" + voiceRoom).emit(
      "VOICE_PLAYER_LEFT",
      socket.id
    );

    socket.data.voiceRoom = null;
  });
}

module.exports = { setupVoiceSecurity };

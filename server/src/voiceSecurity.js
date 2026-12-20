
function setupVoiceSecurity(io, socket) {
  socket.on("VOICE_JOIN", data => {
    const gameRoom = socket.data.roomId;
    const voiceRoom = data?.roomId;

    if (!gameRoom || !voiceRoom) return;
    if (gameRoom !== voiceRoom) return;

    socket.join("voice:" + voiceRoom);
    socket.data.voiceRoom = voiceRoom;

    socket.to("voice:" + voiceRoom).emit(
      "VOICE_PLAYER_JOINED",
      socket.id
    );
  });

  socket.on("VOICE_LEAVE", () => {
    const voiceRoom = socket.data.voiceRoom;

    if (!voiceRoom) return;

    socket.to("voice:" + voiceRoom).emit(
      "VOICE_PLAYER_LEFT",
      socket.id
    );

    socket.leave("voice:" + voiceRoom);
    socket.data.voiceRoom = null;
  });

  socket.on("disconnect", () => {
    const voiceRoom = socket.data.voiceRoom;

    if (voiceRoom) {
      socket.to("voice:" + voiceRoom).emit(
        "VOICE_PLAYER_LEFT",
        socket.id
      );
    }
  });
}

module.exports = { setupVoiceSecurity };

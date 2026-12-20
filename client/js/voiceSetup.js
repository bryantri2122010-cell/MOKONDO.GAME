
const {
  joinVoiceRoom,
  leaveVoiceRoom,
  getVoicePlayers
} = require("./voiceRooms");

function setupVoiceRoom(io, socket) {
  socket.on("VOICE_JOIN", roomId => {
    if (
      typeof roomId !== "string" ||
      !socket.rooms.has(roomId)
    ) return;

    joinVoiceRoom(roomId, socket.id);
    socket.data.voiceRoom = roomId;

    socket.to(roomId).emit("VOICE_PLAYER_JOINED", {
      playerId: socket.id,
      players: getVoicePlayers(roomId)
    });
  });

  socket.on("VOICE_LEAVE", () => {
    const roomId = socket.data.voiceRoom;

    if (!roomId) return;

    leaveVoiceRoom(roomId, socket.id);
    socket.to(roomId).emit("VOICE_PLAYER_LEFT", socket.id);

    socket.data.voiceRoom = null;
  });

  socket.on("disconnect", () => {
    const roomId = socket.data.voiceRoom;

    if (roomId) {
      leaveVoiceRoom(roomId, socket.id);
    }
  });
}

module.exports = { setupVoiceRoom };

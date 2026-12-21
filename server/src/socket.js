
const {
  setupVoiceSignaling
} = require("./voiceSignaling");

const {
  setupVoiceSecurity,
  leaveVoiceRoom
} = require("./voiceSecurity");

const { setupChat } = require("./chat");
const { setupGameSync } = require("./gameSync");
const { setupGameActions } = require("./gameActions");

const {
  rooms,
  createRoom,
  joinRoom,
  leaveRoom
} = require("./rooms");

const MAX_PLAYERS = 8;

function setupSocket(io) {
  io.on("connection", socket => {
    console.log("Pemain terhubung:", socket.id);

    setupGameSync(io, socket);
    setupGameActions(io, socket);
    setupVoiceSignaling(io, socket);
    setupVoiceSecurity(io, socket);
    setupChat(io, socket);

    socket.on("PING", () => {
      socket.emit("PONG", {
        timestamp: Date.now()
      });
    });

    socket.on("ROOM_JOIN", data => {
      const roomId = String(data?.roomId || "").trim();

      const playerName = String(data?.playerName || "Pemain")
        .trim()
        .slice(0, 20);

      if (
        !roomId ||
        roomId.length > 30 ||
        !/^[a-zA-Z0-9_-]+$/.test(roomId)
      ) {
        return socket.emit("ROOM_ERROR", {
          message: "ID room tidak valid"
        });
      }

      if (socket.data.roomId === roomId) return;

      if (socket.data.roomId) {
        return socket.emit("ROOM_ERROR", {
          message: "Keluar dari room lama terlebih dahulu"
        });
      }

      if (!rooms.has(roomId)) {
        createRoom(roomId, socket.id);
      }

      if (!joinRoom(roomId, socket.id)) {
        return socket.emit("ROOM_ERROR", {
          message: "Room penuh atau tidak tersedia"
        });
      }

      socket.join(roomId);
      socket.data.roomId = roomId;
      socket.data.playerName = playerName;

      socket.emit("ROOM_JOINED", {
        roomId,
        playerId: socket.id,
        playerName
      });

      const room = rooms.get(roomId);

      io.to(roomId).emit("ROOM_PLAYERS", {
        roomId,
        players: room.players.map(id => ({
          id,
          name: id === socket.id
            ? playerName
            : "Pemain"
        })),
        maxPlayers: MAX_PLAYERS
      });
    });

    socket.on("ROOM_LEAVE", data => {
      const roomId = socket.data.roomId;

      if (!roomId) return;
      if (data?.roomId && data.roomId !== roomId) return;

      // Keluar dari voice room terlebih dahulu
      leaveVoiceRoom(socket);

      socket.leave(roomId);
      leaveRoom(roomId, socket.id);

      socket.data.roomId = null;
      socket.data.playerName = null;

      io.to(roomId).emit("ROOM_PLAYERS", {
        roomId,
        players: (rooms.get(roomId)?.players || []).map(id => ({
          id,
          name: "Pemain"
        })),
        maxPlayers: MAX_PLAYERS
      });

      socket.emit("ROOM_LEFT", { roomId });
    });

    socket.on("disconnect", () => {
      const roomId = socket.data.roomId;

      if (roomId) {
        leaveRoom(roomId, socket.id);

        socket.to(roomId).emit("PLAYER_LEFT", {
          id: socket.id
        });
      }

      console.log("Pemain keluar:", socket.id);
    });
  });
}

module.exports = { setupSocket };
 

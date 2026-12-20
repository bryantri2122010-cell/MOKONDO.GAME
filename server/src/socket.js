 
const {
  setupVoiceSignaling
} = require("./voiceSignaling");

const {
  setupVoiceSecurity
} = require("./voiceSecurity");

const {
  setupChat
} = require("./chat");

const {
  setupGameSync
} = require("./gameSync");

const {
  setupGameActions
} = require("./gameActions");

function setupSocket(io) {
  io.on("connection", socket => {
    console.log("Pemain terhubung:", socket.id);

    // GAME
    setupGameSync(io, socket);
    setupGameActions(io, socket);

    // PING
    socket.on("PING", () => {
      socket.emit("PONG", {
        timestamp: Date.now()
      });
    });

    // VOICE
    setupVoiceSignaling(io, socket);
    setupVoiceSecurity(io, socket);

    // CHAT
    setupChat(io, socket);

    socket.on("disconnect", () => {
      console.log("Pemain keluar:", socket.id);
    });
  });
}

module.exports = { setupSocket };

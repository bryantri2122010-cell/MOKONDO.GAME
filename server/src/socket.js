 
const {
  setupVoiceSignaling
} = require("./voiceSignaling");

const {
  setupVoiceRoom
} = require("./voiceSetup");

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

    // VOICE DAN CHAT
    setupVoiceSignaling(io, socket);
    setupVoiceRoom(io, socket);
    setupChat(io, socket);

    socket.on("disconnect", () => {
      console.log("Pemain keluar:", socket.id);
    });
  });
}

module.exports = { setupSocket };


const { setupGameNetwork } = require("./gameNetwork");
const { setupGameActions } = require("./gameActions");
const { setupGameSync } = require("./gameSync");
const { startGameLoop } = require("./gameLoop");

let loopStarted = false;

function setupGameNetworkSystem(io, socket) {
  setupGameNetwork(io, socket);
  setupGameActions(io, socket);
  setupGameSync(io, socket);

  if (!loopStarted) {
    startGameLoop(io);
    loopStarted = true;
  }
}

module.exports = { setupGameNetworkSystem };

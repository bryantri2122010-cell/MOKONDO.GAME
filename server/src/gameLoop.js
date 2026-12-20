
const { Server } = require("socket.io");

const TICK_RATE = 20;
const INTERVAL = 1000 / TICK_RATE;

let loop = null;

function startGameLoop(io) {
  if (loop) return;

  loop = setInterval(() => {
    for (const [roomId] of io.sockets.adapter.rooms) {
      const room = io.sockets.adapter.rooms.get(roomId);

      if (!room || room.size < 1) continue;

      io.to(roomId).emit("GAME_TICK", {
        timestamp: Date.now()
      });
    }
  }, INTERVAL);
}

function stopGameLoop() {
  if (loop) {
    clearInterval(loop);
    loop = null;
  }
}

module.exports = {
  startGameLoop,
  stopGameLoop
};

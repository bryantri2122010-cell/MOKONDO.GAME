
function setupVoiceSignaling(io, socket) {
  function canSignal(data) {
    if (!data?.target) return false;

    const voiceRoom = socket.data.voiceRoom;
    if (!voiceRoom) return false;

    const target = io.sockets.sockets.get(data.target);

    if (!target) return false;

    return target.data.voiceRoom === voiceRoom;
  }

  socket.on("VOICE_OFFER", data => {
    if (!data?.offer || !canSignal(data)) return;

    io.to(data.target).emit("VOICE_OFFER", {
      sender: socket.id,
      offer: data.offer
    });
  });

  socket.on("VOICE_ANSWER", data => {
    if (!data?.answer || !canSignal(data)) return;

    io.to(data.target).emit("VOICE_ANSWER", {
      sender: socket.id,
      answer: data.answer
    });
  });

  socket.on("VOICE_ICE", data => {
    if (!data?.candidate || !canSignal(data)) return;

    io.to(data.target).emit("VOICE_ICE", {
      sender: socket.id,
      candidate: data.candidate
    });
  });
}

module.exports = { setupVoiceSignaling };

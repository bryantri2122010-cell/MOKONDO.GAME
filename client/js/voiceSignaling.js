
function setupVoiceSignaling(io, socket) {
  socket.on("VOICE_OFFER", data => {
    if (!data?.target || !data?.offer) return;

    io.to(data.target).emit("VOICE_OFFER", {
      sender: socket.id,
      offer: data.offer
    });
  });

  socket.on("VOICE_ANSWER", data => {
    if (!data?.target || !data?.answer) return;

    io.to(data.target).emit("VOICE_ANSWER", {
      sender: socket.id,
      answer: data.answer
    });
  });

  socket.on("VOICE_ICE", data => {
    if (!data?.target || !data?.candidate) return;

    io.to(data.target).emit("VOICE_ICE", {
      sender: socket.id,
      candidate: data.candidate
    });
  });
}

module.exports = { setupVoiceSignaling };

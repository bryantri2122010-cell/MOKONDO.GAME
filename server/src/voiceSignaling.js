
function setupVoiceSignaling(io, socket) {
  function findAuthorizedTarget(targetId) {
    const senderRoom = socket.data.voiceRoom;

    if (!senderRoom || !targetId) return null;

    const target = io.sockets.sockets.get(targetId);

    if (!target) return null;
    if (target.id === socket.id) return null;
    if (target.data.voiceRoom !== senderRoom) return null;

    return target;
  }

  socket.on("VOICE_OFFER", data => {
    const target = findAuthorizedTarget(data?.targetId);
    if (!target) return;

    target.emit("VOICE_OFFER", {
      from: socket.id,
      offer: data.offer
    });
  });

  socket.on("VOICE_ANSWER", data => {
    const target = findAuthorizedTarget(data?.targetId);
    if (!target) return;

    target.emit("VOICE_ANSWER", {
      from: socket.id,
      answer: data.answer
    });
  });

  socket.on("VOICE_ICE", data => {
    const target = findAuthorizedTarget(data?.targetId);
    if (!target) return;

    target.emit("VOICE_ICE", {
      from: socket.id,
      candidate: data.candidate
    });
  });
}

module.exports = { setupVoiceSignaling };

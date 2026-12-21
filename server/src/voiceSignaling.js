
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
    if (!data?.offer) return;

    const target = findAuthorizedTarget(data.target);
    if (!target) return;

    target.emit("VOICE_OFFER", {
      sender: socket.id,
      offer: data.offer
    });
  });

  socket.on("VOICE_ANSWER", data => {
    if (!data?.answer) return;

    const target = findAuthorizedTarget(data.target);
    if (!target) return;

    target.emit("VOICE_ANSWER", {
      sender: socket.id,
      answer: data.answer
    });
  });

  socket.on("VOICE_ICE", data => {
    if (!data?.candidate) return;

    const target = findAuthorizedTarget(data.target);
    if (!target) return;

    target.emit("VOICE_ICE", {
      sender: socket.id,
      candidate: data.candidate
    });
  });
}

module.exports = { setupVoiceSignaling };

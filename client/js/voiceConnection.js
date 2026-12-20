

import { getMicrophoneStream } from "./voiceChat.js";

const peers = new Map();

const rtcConfig = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" }
  ]
};

function createPeer(playerId, socket) {
  if (peers.has(playerId)) {
    return peers.get(playerId);
  }

  const stream = getMicrophoneStream();

  if (!stream) {
    throw new Error("Mikrofon belum aktif");
  }

  const peer = new RTCPeerConnection(rtcConfig);

  stream.getTracks().forEach(track => {
    peer.addTrack(track, stream);
  });

  peer.onicecandidate = event => {
    if (event.candidate) {
      socket.emit("VOICE_ICE", {
        target: playerId,
        candidate: event.candidate
      });
    }
  };

  peer.ontrack = event => {
    let audio = document.getElementById(
      "voice-" + playerId
    );

    if (!audio) {
      audio = document.createElement("audio");
      audio.id = "voice-" + playerId;
      audio.autoplay = true;
      document.body.appendChild(audio);
    }

    audio.srcObject = event.streams[0];
    audio.play().catch(() => {});
  };

  peers.set(playerId, peer);
  return peer;
}

export async function callPlayer(playerId, socket) {
  const peer = createPeer(playerId, socket);

  const offer = await peer.createOffer();
  await peer.setLocalDescription(offer);

  socket.emit("VOICE_OFFER", {
    target: playerId,
    offer
  });
}

export async function setupVoiceEvents(socket) {
  socket.on("VOICE_OFFER", async data => {
    const peer = createPeer(data.sender, socket);

    await peer.setRemoteDescription(data.offer);

    const answer = await peer.createAnswer();
    await peer.setLocalDescription(answer);

    socket.emit("VOICE_ANSWER", {
      target: data.sender,
      answer
    });
  });

  socket.on("VOICE_ANSWER", async data => {
    const peer = peers.get(data.sender);

    if (peer) {
      await peer.setRemoteDescription(data.answer);
    }
  });

  socket.on("VOICE_ICE", async data => {
    const peer = peers.get(data.sender);

    if (peer && data.candidate) {
      await peer.addIceCandidate(data.candidate);
    }
  });

  socket.on("VOICE_PLAYER_LEFT", playerId => {
    closeVoiceConnection(playerId);
  });
}

export function closeVoiceConnection(playerId) {
  const peer = peers.get(playerId);

  if (peer) {
    peer.close();
    peers.delete(playerId);
  }

  document.getElementById(
    "voice-" + playerId
  )?.remove();
}

export function closeAllVoiceConnections() {
  for (const id of [...peers.keys()]) {
    closeVoiceConnection(id);
  }
}

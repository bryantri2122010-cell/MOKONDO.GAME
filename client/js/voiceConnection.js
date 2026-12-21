 
import { getMicrophoneStream } from "./voiceChat.js";

const peers = new Map();
const pendingIce = new Map();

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

  stream.getAudioTracks().forEach(track => {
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
    let audio = document.getElementById("voice-" + playerId);

    if (!audio) {
      audio = document.createElement("audio");
      audio.id = "voice-" + playerId;
      audio.autoplay = true;
      audio.playsInline = true;
      document.body.appendChild(audio);
    }

    audio.srcObject = event.streams[0];

    audio.play().catch(error => {
      console.warn("Audio belum bisa diputar:", error);
    });
  };

  peer.onconnectionstatechange = () => {
    console.log(
      "Voice connection:",
      playerId,
      peer.connectionState
    );

    if (
      peer.connectionState === "failed" ||
      peer.connectionState === "closed"
    ) {
      closeVoiceConnection(playerId);
    }
  };

  peers.set(playerId, peer);

  return peer;
}

async function addPendingIce(playerId, peer) {
  const candidates = pendingIce.get(playerId) || [];

  for (const candidate of candidates) {
    await peer.addIceCandidate(candidate);
  }

  pendingIce.delete(playerId);
}

export async function callPlayer(playerId, socket) {
  try {
    if (!playerId || peers.has(playerId)) return;

    const peer = createPeer(playerId, socket);

    const offer = await peer.createOffer();

    await peer.setLocalDescription(offer);

    socket.emit("VOICE_OFFER", {
      target: playerId,
      offer
    });
  } catch (error) {
    console.error("Gagal memanggil pemain:", error);
    closeVoiceConnection(playerId);
  }
}

export function setupVoiceEvents(socket) {
  socket.on("VOICE_PLAYERS", async players => {
    if (!Array.isArray(players)) return;

    for (const playerId of players) {
      await callPlayer(playerId, socket);
    }
  });

  socket.on("VOICE_OFFER", async data => {
    try {
      if (!data?.sender || !data?.offer) return;

      const peer = createPeer(data.sender, socket);

      await peer.setRemoteDescription(data.offer);

      await addPendingIce(data.sender, peer);

      const answer = await peer.createAnswer();

      await peer.setLocalDescription(answer);

      socket.emit("VOICE_ANSWER", {
        target: data.sender,
        answer
      });
    } catch (error) {
      console.error("Gagal menerima offer:", error);
    }
  });

  socket.on("VOICE_ANSWER", async data => {
    try {
      const peer = peers.get(data?.sender);

      if (!peer || !data?.answer) return;

      await peer.setRemoteDescription(data.answer);

      await addPendingIce(data.sender, peer);
    } catch (error) {
      console.error("Gagal menerima answer:", error);
    }
  });

  socket.on("VOICE_ICE", async data => {
    try {
      if (!data?.sender || !data?.candidate) return;

      const peer = peers.get(data.sender);

      if (!peer || !peer.remoteDescription) {
        const list = pendingIce.get(data.sender) || [];

        list.push(data.candidate);

        pendingIce.set(data.sender, list);
        return;
      }

      await peer.addIceCandidate(data.candidate);
    } catch (error) {
      console.error("ICE gagal:", error);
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

  pendingIce.delete(playerId);

  document.getElementById("voice-" + playerId)?.remove();
}

export function closeAllVoiceConnections() {
  for (const id of [...peers.keys()]) {
    closeVoiceConnection(id);
  }

  pendingIce.clear();
}

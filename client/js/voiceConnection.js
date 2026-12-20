
import { getMicrophoneStream } from "./voiceChat.js";

const peers = new Map();

const rtcConfig = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" }
  ]
};

export async function createVoiceConnection(
  playerId,
  sendSignal
) {
  const stream = getMicrophoneStream();

  if (!stream) {
    throw new Error("Aktifkan mikrofon terlebih dahulu");
  }

  const peer = new RTCPeerConnection(rtcConfig);

  stream.getTracks().forEach(track => {
    peer.addTrack(track, stream);
  });

  peer.onicecandidate = event => {
    if (event.candidate) {
      sendSignal("VOICE_ICE", {
        target: playerId,
        candidate: event.candidate
      });
    }
  };

  peer.ontrack = event => {
    const audio = new Audio();
    audio.srcObject = event.streams[0];
    audio.autoplay = true;
    audio.play().catch(() => {});
  };

  peers.set(playerId, peer);
  return peer;
}

export function closeVoiceConnection(playerId) {
  const peer = peers.get(playerId);

  if (peer) {
    peer.close();
    peers.delete(playerId);
  }
}

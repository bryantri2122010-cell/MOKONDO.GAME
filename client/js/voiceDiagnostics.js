
import { getSocket } from "./socketClient.js";

export function getVoiceDiagnostics() {
  const socket = getSocket();

  const supported = typeof RTCPeerConnection !== "undefined";
  const microphone = Boolean(
    navigator.mediaDevices?.getUserMedia
  );

  return {
    socketConnected: Boolean(socket?.connected),
    webRTC: supported,
    microphone,
    secureContext: window.isSecureContext,
    browser: navigator.userAgent
  };
}

export function checkVoiceReady() {
  const report = getVoiceDiagnostics();

  return (
    report.socketConnected &&
    report.webRTC &&
    report.microphone &&
    report.secureContext
  );
}

export function printVoiceDiagnostics() {
  const report = getVoiceDiagnostics();

  console.table(report);

  return report;
}

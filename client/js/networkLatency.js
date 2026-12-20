
import { getSocket } from "./socketClient.js";

let pingTime = 0;
let latency = 0;
let interval = null;

export function setupLatency() {
  const socket = getSocket();

  if (!socket) return false;

  socket.on("PONG", () => {
    latency = Date.now() - pingTime;
  });

  return true;
}

export function startLatencyCheck(delay = 5000) {
  stopLatencyCheck();

  const socket = getSocket();
  if (!socket) return false;

  interval = setInterval(() => {
    if (!socket.connected) return;

    pingTime = Date.now();
    socket.emit("PING");
  }, delay);

  return true;
}

export function stopLatencyCheck() {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }
}

export function getLatency() {
  return latency;
}

export function getLatencyLabel() {
  if (!latency) return "Mengukur...";
  if (latency < 100) return latency + " ms - Bagus";
  if (latency < 250) return latency + " ms - Sedang";
  return latency + " ms - Lambat";
}


import { getSocket } from "./socketClient.js";

const queue = [];
const MAX_QUEUE = 100;

export function queueNetworkEvent(event, data = {}) {
  if (!event || typeof event !== "string") return false;
  if (queue.length >= MAX_QUEUE) return false;

  queue.push({ event, data, createdAt: Date.now() });
  return true;
}

export function flushNetworkQueue() {
  const socket = getSocket();

  if (!socket?.connected) return 0;

  let sent = 0;

  while (queue.length > 0) {
    const item = queue.shift();
    socket.emit(item.event, item.data);
    sent++;
  }

  return sent;
}

export function getNetworkQueueSize() {
  return queue.length;
}

export function clearNetworkQueue() {
  queue.length = 0;
}

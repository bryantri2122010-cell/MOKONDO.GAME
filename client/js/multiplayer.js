 
import { connectServer, getSocket, disconnectServer } from "./socketClient.js";

let connected = false;

export function connectMultiplayer(serverURL) {
  return new Promise((resolve, reject) => {
    try {
      const socket = connectServer(serverURL);

      socket.once("connect", () => {
        connected = true;
        resolve(true);
      });

      socket.once("connect_error", error => {
        connected = false;
        reject(error);
      });
    } catch (error) {
      reject(error);
    }
  });
}

export function sendMultiplayer(type, data = {}) {
  const socket = getSocket();

  if (!socket?.connected) return false;

  socket.emit(type, data);
  return true;
}

export function onMultiplayerMessage(type, callback) {
  const socket = getSocket();

  if (!socket) return;

  socket.on(type, callback);
}

export function isMultiplayerConnected() {
  return connected;
}

export function disconnectMultiplayer() {
  disconnectServer();
  connected = false;
}

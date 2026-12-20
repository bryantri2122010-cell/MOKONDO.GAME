
import { getSocket } from "./socketClient.js";

export function sendGameMessage(message) {
  const socket = getSocket();

  if (!socket?.connected) return false;

  const text = String(message || "").trim();

  if (!text || text.length > 200) return false;

  socket.emit("CHAT_MESSAGE", {
    message: text
  });

  return true;
}

export function setupGameChat(callback) {
  const socket = getSocket();

  if (!socket) return false;

  socket.on("CHAT_MESSAGE", data => {
    if (typeof callback === "function") {
      callback({
        name: data.name || "Pemain",
        message: data.message || "",
        time: data.time || Date.now()
      });
    }
  });

  return true;
}

export function removeGameChat() {
  const socket = getSocket();
  if (socket) socket.off("CHAT_MESSAGE");
}

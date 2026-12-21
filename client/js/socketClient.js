 
let socket = null;

export function connectServer(serverURL) {
  if (socket?.connected) return socket;

  if (typeof window.io !== "function") {
    throw new Error("Socket.IO client belum dimuat");
  }

  if (socket) {
    socket.connect();
    return socket;
  }

  socket = window.io(serverURL, {
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    timeout: 10000
  });

  socket.on("connect", () => {
    console.log("Terhubung:", socket.id);
  });

  socket.on("disconnect", reason => {
    console.log("Koneksi terputus:", reason);
  });

  socket.on("connect_error", error => {
    console.error("Koneksi gagal:", error.message);
  });

  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectServer() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

 
let connection = null;
let connected = false;

export function connectMultiplayer(serverURL) {
  return new Promise((resolve, reject) => {
    try {
      connection = new WebSocket(serverURL);

      connection.onopen = () => {
        connected = true;
        resolve(true);
      };

      connection.onerror = () => {
        connected = false;
        reject(new Error("Koneksi server gagal"));
      };

      connection.onclose = () => {
        connected = false;
      };
    } catch (error) {
      reject(error);
    }
  });
}

export function sendMultiplayer(data) {
  if (!connected || !connection) return false;

  connection.send(JSON.stringify(data));
  return true;
}

export function onMultiplayerMessage(callback) {
  if (!connection) return;

  connection.onmessage = event => {
    try {
      callback(JSON.parse(event.data));
    } catch {
      console.warn("Pesan server tidak valid");
    }
  };
}

export function isMultiplayerConnected() {
  return connected;
}

export function disconnectMultiplayer() {
  if (connection) connection.close();
  connection = null;
  connected = false;
}


export const NETWORK_CONFIG = {
  reconnect: true,
  reconnectAttempts: 10,
  reconnectDelay: 2000,
  timeout: 10000,
  maxChatLength: 200,
  maxRoomPlayers: 20,
  positionUpdateRate: 100,
  interpolationSpeed: 0.2
};

export function getNetworkConfig() {
  return { ...NETWORK_CONFIG };
}

export function updateNetworkConfig(settings = {}) {
  Object.keys(NETWORK_CONFIG).forEach(key => {
    if (Object.prototype.hasOwnProperty.call(settings, key)) {
      NETWORK_CONFIG[key] = settings[key];
    }
  });

  return getNetworkConfig();
}

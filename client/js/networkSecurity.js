
const LIMITS = {
  maxMessageLength: 200,
  maxPlayerNameLength: 20,
  maxRoomIdLength: 32,
  maxCoordinate: 100000
};

export function cleanText(value, maxLength = 200) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function validatePlayerName(name) {
  const value = cleanText(name, LIMITS.maxPlayerNameLength);
  return value.length >= 2 ? value : null;
}

export function validateRoomId(roomId) {
  const value = cleanText(roomId, LIMITS.maxRoomIdLength);
  return /^[a-zA-Z0-9_-]{3,32}$/.test(value) ? value : null;
}

export function validatePosition(position) {
  if (!position) return false;

  const x = Number(position.x);
  const y = Number(position.y);

  return Number.isFinite(x) &&
    Number.isFinite(y) &&
    Math.abs(x) <= LIMITS.maxCoordinate &&
    Math.abs(y) <= LIMITS.maxCoordinate;
}

export function validateChatMessage(message) {
  const value = cleanText(message, LIMITS.maxMessageLength);
  return value.length > 0 ? value : null;
}

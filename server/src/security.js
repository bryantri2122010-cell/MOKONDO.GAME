
function cleanText(value, maxLength = 30) {
  return String(value || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function validRoomId(value) {
  return /^[a-zA-Z0-9_-]{3,20}$/.test(
    String(value || "")
  );
}

function validPlayerName(value) {
  const name = cleanText(value, 20);
  return name.length >= 3 ? name : null;
}

module.exports = {
  cleanText,
  validRoomId,
  validPlayerName
};

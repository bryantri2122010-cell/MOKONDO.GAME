
export const GAME_INFO = {
  name: "MOKONDO GAME",
  version: "1.0.0",
  genre: "Adventure Fantasy 2D",
  developer: "BRYEN TRY WANDOKO"
};

export function randomMessage() {
  const messages = [
    "Sabar ngab, petualangan dimulai!",
    "Monster lagi tidur, jangan berisik!",
    "Diamond bukan daun, jangan dipetik sembarangan!",
    "Hutan ini bukan tempat healing biasa!",
    "Server lagi ngopi, ngab!"
  ];

  return messages[
    Math.floor(Math.random() * messages.length)
  ];
}

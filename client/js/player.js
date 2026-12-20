 
import { CONFIG } from "./config.js";
import { input } from "./input.js";

export const player = {
  x: 480,
  y: 270,
  size: 24,
  color: "#ffdf9a"
};

export function updatePlayer(delta, width, height) {
  const speed = CONFIG.playerSpeed * delta / 1000;

  if (input.left) player.x -= speed;
  if (input.right) player.x += speed;
  if (input.up) player.y -= speed;
  if (input.down) player.y += speed;

  player.x = Math.max(20, Math.min(width - 20, player.x));
  player.y = Math.max(20, Math.min(height - 20, player.y));
}

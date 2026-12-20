
import { enemies } from "./enemies.js";

export function attackEnemy(player) {
  let hit = false;

  enemies.forEach(enemy => {
    if (!enemy.alive) return;

    const distance = Math.hypot(
      player.x - enemy.x,
      player.y - enemy.y
    );

    if (distance < 65) {
      enemy.hp -= 1;
      hit = true;

      if (enemy.hp <= 0) {
        enemy.alive = false;
      }
    }
  });

  return hit;
}

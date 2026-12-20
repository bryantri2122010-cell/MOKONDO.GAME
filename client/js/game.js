
import { player, updatePlayer } from "./player.js";
import { world, createWorld, drawWorld } from "./world.js";
import { state, saveState } from "./state.js";
import { updateHUD } from "./hud.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let running = false;
let previousTime = 0;
let animationId = null;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;

  canvas.width = Math.floor(canvas.clientWidth * ratio);
  canvas.height = Math.floor(canvas.clientHeight * ratio);

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function collectDiamonds() {
  for (const gem of world.diamonds) {
    if (!gem.active) continue;

    const dx = player.x - gem.x;
    const dy = player.y - gem.y;

    if (Math.hypot(dx, dy) < 30) {
      gem.active = false;
      state.diamonds += 1;

      if (state.diamonds % 10 === 0) {
        state.level += 1;
      }

      saveState();
      updateHUD();
    }
  }
}

function drawPlayer() {
  ctx.fillStyle = "#704020";
  ctx.fillRect(player.x - 9, player.y + 7, 18, 14);

  ctx.fillStyle = player.color;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.size / 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#202020";
  ctx.fillRect(player.x - 5, player.y - 3, 3, 3);
  ctx.fillRect(player.x + 2, player.y - 3, 3, 3);
}

function loop(time) {
  if (!running) return;

  const delta = Math.min(time - previousTime, 50);
  previousTime = time;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  updatePlayer(delta, width, height);
  collectDiamonds();

  ctx.clearRect(0, 0, width, height);
  drawWorld(ctx, width, height);
  drawPlayer();

  animationId = requestAnimationFrame(loop);
}

export function startGame() {
  stopGame();

  resizeCanvas();

  player.x = canvas.clientWidth / 2;
  player.y = canvas.clientHeight / 2;

  createWorld(canvas.clientWidth, canvas.clientHeight);
  updateHUD();

  running = true;
  previousTime = performance.now();
  animationId = requestAnimationFrame(loop);
}

export function stopGame() {
  running = false;

  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

window.addEventListener("resize", () => {
  if (running) resizeCanvas();
});

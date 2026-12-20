
export function drawMinimap(ctx, player, width, height) {
  const size = 110;
  const x = width - size - 15;
  const y = 75;

  ctx.fillStyle = "#071d18cc";
  ctx.fillRect(x, y, size, size);

  ctx.strokeStyle = "#ffffff";
  ctx.strokeRect(x, y, size, size);

  ctx.fillStyle = "#48ff83";
  ctx.beginPath();
  ctx.arc(
    x + player.x / width * size,
    y + player.y / height * size,
    4,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

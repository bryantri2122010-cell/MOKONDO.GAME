
const particles = [];

export function spawnParticles(x, y, color = "#ffe45c") {
  for (let i = 0; i < 8; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 100,
      vy: (Math.random() - 0.5) * 100,
      life: 500,
      color
    });
  }
}

export function updateParticles(delta) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.vx * delta / 1000;
    p.y += p.vy * delta / 1000;
    p.life -= delta;

    if (p.life <= 0) particles.splice(i, 1);
  }
}

export function drawParticles(ctx) {
  particles.forEach(p => {
    ctx.globalAlpha = Math.max(0, p.life / 500);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 5, 5);
  });

  ctx.globalAlpha = 1;
}

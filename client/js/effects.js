
export const effects = [];

export function addEffect(x, y, color = "#ffffff") {
  effects.push({
    x,
    y,
    color,
    life: 500,
    size: 5
  });
}

export function updateEffects(delta) {
  for (let i = effects.length - 1; i >= 0; i--) {
    effects[i].life -= delta;
    effects[i].size += delta * 0.02;

    if (effects[i].life <= 0) {
      effects.splice(i, 1);
    }
  }
}

export function drawEffects(ctx) {
  effects.forEach(effect => {
    ctx.globalAlpha = Math.max(0, effect.life / 500);
    ctx.fillStyle = effect.color;
    ctx.beginPath();
    ctx.arc(
      effect.x,
      effect.y,
      effect.size,
      0,
      Math.PI * 2
    );
    ctx.fill();
  });

  ctx.globalAlpha = 1;
}

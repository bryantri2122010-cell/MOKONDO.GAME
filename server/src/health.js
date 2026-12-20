
function damagePlayer(player, damage) {
  if (!player) return null;

  const amount = Math.max(
    0,
    Math.min(100, Number(damage) || 0)
  );

  player.health = Math.max(
    0,
    player.health - amount
  );

  return player.health;
}

function healPlayer(player, amount) {
  if (!player) return null;

  const healing = Math.max(
    0,
    Math.min(100, Number(amount) || 0)
  );

  player.health = Math.min(
    100,
    player.health + healing
  );

  return player.health;
}

module.exports = {
  damagePlayer,
  healPlayer
};

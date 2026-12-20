
export const playerStats = {
  attack: 10,
  defense: 5,
  experience: 0,
  maxExperience: 100
};

export function addExperience(amount) {
  playerStats.experience += amount;

  while (playerStats.experience >= playerStats.maxExperience) {
    playerStats.experience -= playerStats.maxExperience;
    playerStats.maxExperience += 50;
  }
}

export function improveStat(type, amount) {
  if (type in playerStats && type !== "experience" &&
      type !== "maxExperience") {
    playerStats[type] += amount;
  }
}

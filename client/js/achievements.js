
export const achievements = [
  {
    id: "first_gem",
    title: "Diamond Pertama",
    description: "Kumpulkan diamond pertama",
    unlocked: false
  },
  {
    id: "explorer",
    title: "Penjelajah",
    description: "Kumpulkan 10 diamond",
    unlocked: false
  }
];

export function unlockAchievement(id) {
  const item = achievements.find(a => a.id === id);

  if (!item || item.unlocked) return false;

  item.unlocked = true;
  return true;
}

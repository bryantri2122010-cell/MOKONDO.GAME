
export const skills = [
  {
    id: "slash",
    name: "Pedang Cahaya",
    damage: 20,
    unlocked: true
  },
  {
    id: "fire",
    name: "Api Hutan",
    damage: 35,
    unlocked: false
  },
  {
    id: "storm",
    name: "Badai Kristal",
    damage: 50,
    unlocked: false
  }
];

export function unlockSkill(id) {
  const skill = skills.find(item => item.id === id);

  if (!skill) return false;

  skill.unlocked = true;
  return true;
}

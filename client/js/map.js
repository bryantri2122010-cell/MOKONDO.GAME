
export const maps = [
  {
    id: 1,
    name: "Hutan Mokondo",
    unlocked: true
  },
  {
    id: 2,
    name: "Pegunungan Kristal",
    unlocked: false
  },
  {
    id: 3,
    name: "Kerajaan Awan",
    unlocked: false
  }
];

export function unlockMap(id) {
  const map = maps.find(item => item.id === id);

  if (!map) return false;

  map.unlocked = true;
  return true;
}

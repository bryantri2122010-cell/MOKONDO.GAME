 
export const equipment = {
  weapon: null,
  armor: null,
  accessory: null
};

export function equipItem(slot, item) {
  if (!(slot in equipment)) return false;

  equipment[slot] = item;
  return true;
}

export function unequipItem(slot) {
  if (!(slot in equipment)) return false;

  equipment[slot] = null;
  return true;
}

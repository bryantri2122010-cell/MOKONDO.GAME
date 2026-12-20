
export const shopItems = [
  { name: "Potion", price: 5 },
  { name: "Pedang Kayu", price: 10 },
  { name: "Perisai Hutan", price: 15 }
];

export function buyItem(itemName, state, inventory) {
  const item = shopItems.find(i => i.name === itemName);

  if (!item || state.diamonds < item.price) {
    return false;
  }

  state.diamonds -= item.price;

  const existing = inventory.find(i => i.name === item.name);

  if (existing) {
    existing.amount++;
  } else {
    inventory.push({ name: item.name, amount: 1 });
  }

  return true;
}

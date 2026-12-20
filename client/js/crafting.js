
export const recipes = [
  {
    name: "Potion",
    materials: {
      "Daun Hutan": 2,
      "Kristal": 1
    }
  },
  {
    name: "Pedang Kristal",
    materials: {
      "Kristal": 5,
      "Kayu": 3
    }
  }
];

export function getRecipes() {
  return recipes;
}

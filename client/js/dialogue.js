 
export const dialogues = {
  guardian: [
    "Selamat datang, petualang!",
    "Hutan ini menyimpan banyak rahasia.",
    "Kumpulkan kristal untuk menjadi kuat!"
  ],

  merchant: [
    "Selamat datang di toko!",
    "Barang bagus menunggumu.",
    "Jangan lupa membawa diamond!"
  ]
};

export function getDialogue(character, index = 0) {
  const lines = dialogues[character];

  if (!lines) return "Tidak ada dialog.";

  return lines[index % lines.length];
}

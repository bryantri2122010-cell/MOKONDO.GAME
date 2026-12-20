
export const npcs = [
  {
    name: "Penjaga Hutan",
    x: 150,
    y: 150,
    message: "Selamat datang di Hutan Mokondo! Kumpulkan diamond untuk meningkatkan level."
  },
  {
    name: "Pedagang",
    x: 700,
    y: 300,
    message: "Aku punya banyak barang menarik untuk petualanganmu!"
  }
];

export function drawNPCs(ctx) {
  npcs.forEach(npc => {
    ctx.fillStyle = "#e5a34a";
    ctx.fillRect(npc.x - 10, npc.y - 10, 20, 25);

    ctx.fillStyle = "white";
    ctx.font = "12px Arial";
    ctx.fillText(npc.name, npc.x - 35, npc.y - 20);
  });
}

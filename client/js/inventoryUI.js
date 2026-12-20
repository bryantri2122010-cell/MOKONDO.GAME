 
import { inventory } from "./inventory.js";

export function showInventory() {
  const panel = document.createElement("div");

  panel.style.cssText = `
    position:fixed;
    inset:12%;
    z-index:50;
    padding:20px;
    background:#123524;
    color:white;
    border:2px solid gold;
    border-radius:15px;
    overflow:auto;
  `;

  const title = document.createElement("h2");
  title.textContent = "🎒 INVENTORY";
  panel.appendChild(title);

  inventory.forEach(item => {
    const line = document.createElement("p");
    line.textContent = `${item.name} x${item.amount}`;
    panel.appendChild(line);
  });

  const close = document.createElement("button");
  close.textContent = "TUTUP";
  close.onclick = () => panel.remove();

  panel.appendChild(close);
  document.body.appendChild(panel);
}

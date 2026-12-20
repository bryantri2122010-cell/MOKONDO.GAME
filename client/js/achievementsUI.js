 
import { achievements } from "./achievements.js";

export function showAchievements() {
  const panel = document.createElement("div");

  panel.style.cssText = `
    position:fixed;
    inset:10%;
    z-index:50;
    padding:20px;
    overflow:auto;
    background:#102b20;
    color:white;
    border:2px solid gold;
    border-radius:15px;
  `;

  const title = document.createElement("h2");
  title.textContent = "🏆 PENCAPAIAN";

  panel.appendChild(title);

  achievements.forEach(item => {
    const line = document.createElement("p");
    line.textContent =
      `${item.unlocked ? "✅" : "🔒"} ${item.title}`;
    panel.appendChild(line);
  });

  const close = document.createElement("button");
  close.textContent = "TUTUP";
  close.onclick = () => panel.remove();

  panel.appendChild(close);
  document.body.appendChild(panel);
}

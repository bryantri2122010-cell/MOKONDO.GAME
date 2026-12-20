
import { state } from "./state.js";

export function updateHUD() {
  document.getElementById("levelText").textContent =
    "LEVEL " + state.level;

  document.getElementById("diamondText").textContent =
    "💎 " + state.diamonds;
}


import { startGame, stopGame } from "./game.js";
import { state } from "./state.js";

const loading = document.getElementById("loading");
const menu = document.getElementById("menu");
const settings = document.getElementById("settings");
const info = document.getElementById("info");
const gameScreen = document.getElementById("gameScreen");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const show = element => element.classList.remove("hidden");
const hide = element => element.classList.add("hidden");

let progress = 0;

const loadingTimer = setInterval(() => {
  progress += 2;

  progressFill.style.width = progress + "%";
  progressText.textContent = progress + "%";

  if (progress >= 100) {
    clearInterval(loadingTimer);
    hide(loading);
    show(menu);
  }
}, 50);

document.getElementById("startBtn").addEventListener("click", () => {
  hide(menu);
  show(gameScreen);
  startGame();
});

document.getElementById("settingsBtn").addEventListener("click", () => {
  hide(menu);
  show(settings);
});

document.getElementById("infoBtn").addEventListener("click", () => {
  hide(menu);
  show(info);
});

document.getElementById("backSettings").addEventListener("click", () => {
  show(menu);
  hide(settings);
});

document.getElementById("backInfo").addEventListener("click", () => {
  show(menu);
  hide(info);
});

document.getElementById("exitBtn").addEventListener("click", () => {
  stopGame();
  hide(gameScreen);
  show(menu);
});

document.getElementById("musicToggle").addEventListener("change", event => {
  state.music = event.target.checked;
});

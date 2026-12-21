
import { startGame, stopGame } from "./game.js";
import { state } from "./state.js";

const $ = id => document.getElementById(id);

const screens = [
    "loading",
    "startScreen",
    "loginScreen",
    "menu",
    "modeScreen",
    "roomScreen",
    "gameScreen",
    "settings",
    "info",
    "victoryScreen"
];

function showScreen(id) {
    screens.forEach(screen => {
        $(screen)?.classList.add("hidden");
    });

    $(id)?.classList.remove("hidden");
}

let progress = 0;

const loadingTimer = setInterval(() => {
    progress += 2;

    if ($("progressFill")) {
        $("progressFill").style.width = progress + "%";
    }

    if ($("progressText")) {
        $("progressText").textContent = progress + "%";
    }

    if (progress >= 100) {
        clearInterval(loadingTimer);
        showScreen("startScreen");
    }
}, 50);

// TOMBOL MAIN AWAL
$("enterBtn")?.addEventListener("click", () => {
    showScreen("loginScreen");
});

// LOGIN DEMO
function enterLobby() {
    const username = $("username")?.value.trim();

    if (username) {
        $("playerName").textContent = username;
    } else {
        $("playerName").textContent = "Petualang";
    }

    showScreen("menu");
}

$("loginBtn")?.addEventListener("click", () => {
    if (!$("username").value.trim()) {
        alert("Masukkan username terlebih dahulu!");
        return;
    }

    enterLobby();
});

$("guestBtn")?.addEventListener("click", enterLobby);

// LOBBY
$("startBtn")?.addEventListener("click", () => {
    showScreen("modeScreen");
});

// MODE SINGLE PLAYER
$("singleBtn")?.addEventListener("click", () => {
    showScreen("gameScreen");
    startGame();
});

// MODE MULTIPLAYER
$("multiBtn")?.addEventListener("click", () => {
    showScreen("roomScreen");

    if ($("roomList")) {
        $("roomList").innerHTML =
            "<p>Hubungkan server untuk melihat daftar room.</p>";
    }
});

// TURNAMEN
$("tournamentBtn")?.addEventListener("click", () => {
    alert("Mode turnamen akan segera tersedia!");
});

// ROOM
$("refreshRooms")?.addEventListener("click", () => {
    alert("Daftar room belum terhubung ke server.");
});

$("createRoomBtn")?.addEventListener("click", () => {
    alert("Fitur buat room akan dihubungkan ke server.");
});

$("joinRoomBtn")?.addEventListener("click", () => {
    alert("Fitur gabung room akan dihubungkan ke server.");
});

// PENGATURAN
$("settingsBtn")?.addEventListener("click", () => {
    showScreen("settings");
});

$("backSettings")?.addEventListener("click", () => {
    showScreen("menu");
});

// INFO
$("infoBtn")?.addEventListener("click", () => {
    showScreen("info");
});

$("backInfo")?.addEventListener("click", () => {
    showScreen("menu");
});

// KEMBALI
document.querySelectorAll(".backBtn").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.target);
    });
});

// KELUAR GAME
$("exitBtn")?.addEventListener("click", () => {
    stopGame();
    showScreen("menu");
});

// MUSIK
$("musicToggle")?.addEventListener("change", event => {
    state.music = event.target.checked;
});

// VICTORY
$("victoryOk")?.addEventListener("click", () => {
    showScreen("menu");
});

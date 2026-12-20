
export function notify(message) {
  let box = document.getElementById("gameNotification");

  if (!box) {
    box = document.createElement("div");
    box.id = "gameNotification";

    Object.assign(box.style, {
      position: "fixed",
      top: "80px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "12px 20px",
      borderRadius: "12px",
      background: "#102d20",
      border: "2px solid gold",
      color: "white",
      zIndex: "30",
      textAlign: "center"
    });

    document.body.appendChild(box);
  }

  box.textContent = message;

  clearTimeout(box.timer);

  box.timer = setTimeout(() => {
    box.remove();
  }, 2500);
}

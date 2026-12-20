
export function showVoiceNotification(message, type = "info") {
  let container = document.getElementById("voiceNotifications");

  if (!container) {
    container = document.createElement("div");
    container.id = "voiceNotifications";

    Object.assign(container.style, {
      position: "fixed",
      top: "15px",
      right: "15px",
      zIndex: "9999",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    });

    document.body.appendChild(container);
  }

  const notification = document.createElement("div");

  notification.textContent = String(message || "Pemberitahuan");
  notification.style.background =
    type === "error" ? "#a71919" : "#222";
  notification.style.color = "#fff";
  notification.style.padding = "10px 15px";
  notification.style.borderRadius = "8px";
  notification.style.maxWidth = "260px";

  container.appendChild(notification);

  setTimeout(() => notification.remove(), 3500);
}

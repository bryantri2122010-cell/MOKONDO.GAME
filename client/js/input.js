
export const input = {
  left: false,
  right: false,
  up: false,
  down: false
};

const keys = {
  ArrowLeft: "left",
  a: "left",
  ArrowRight: "right",
  d: "right",
  ArrowUp: "up",
  w: "up",
  ArrowDown: "down",
  s: "down"
};

window.addEventListener("keydown", event => {
  const direction = keys[event.key];
  if (direction) {
    input[direction] = true;
    event.preventDefault();
  }
});

window.addEventListener("keyup", event => {
  const direction = keys[event.key];
  if (direction) input[direction] = false;
});

document.querySelectorAll("#controls button").forEach(button => {
  const direction = button.dataset.key;

  const release = () => {
    input[direction] = false;
  };

  button.addEventListener("pointerdown", event => {
    event.preventDefault();
    input[direction] = true;
  });

  button.addEventListener("pointerup", release);
  button.addEventListener("pointerleave", release);
  button.addEventListener("pointercancel", release);
});

import confetti from "canvas-confetti";

export function launchConfetti() {
  const colors = ["#6c5ce7", "#0a0a0a", "#efeaff"];
  confetti({
    particleCount: 120,
    spread: 90,
    origin: { y: 0.6 },
    colors,
  });
}

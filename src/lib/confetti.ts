type ConfettiFn = (options?: Record<string, unknown>) => void;

let cached: ConfettiFn | null = null;

async function loadConfetti(): Promise<ConfettiFn | null> {
  if (cached) return cached;
  try {
    const mod = await import("canvas-confetti");
    cached = (mod.default ?? mod) as unknown as ConfettiFn;
    return cached;
  } catch {
    return null;
  }
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

export async function popWinConfetti() {
  if (prefersReducedMotion()) return;
  const confetti = await loadConfetti();
  if (!confetti) return;

  // Subtle + premium: small count, short spread, no long trails
  confetti({
    particleCount: 40,
    spread: 58,
    startVelocity: 22,
    gravity: 0.95,
    scalar: 0.9,
    ticks: 180,
    origin: { y: 0.65 }
  });
}


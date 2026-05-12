import confetti from 'canvas-confetti';

/**
 * Celebration confetti — triggered on quiz success, achievements unlocked etc.
 */
export function celebrate(intensity: 'small' | 'medium' | 'big' = 'medium') {
  const count = intensity === 'small' ? 60 : intensity === 'medium' ? 140 : 240;
  const colors = ['#8b5cf6', '#ec4899', '#06d6a0', '#fb5607', '#ffbe0b'];

  const defaults = { origin: { y: 0.65 }, colors, ticks: 220 };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

export function sideCannons() {
  const end = Date.now() + 1000;
  const colors = ['#8b5cf6', '#ec4899'];
  (function frame() {
    confetti({ particleCount: 4, angle: 60,  spread: 55, origin: { x: 0 },   colors });
    confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 },   colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

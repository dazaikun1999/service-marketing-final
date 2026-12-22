import { flushSync } from 'react-dom';

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

interface WaveStop {
  offset: number;
  baseY: number;
  tilt: number;
  amplitude: number;
  phase: number;
}

/**
 * Diagonal multi-crest wave starting ALREADY visible in the top-right corner
 * right around the theme toggle button (0ms instant activation), sweeping
 * smoothly across the viewport until fully sealing 100% at offset 1.
 */
const WAVE_STOPS: WaveStop[] = [
  { offset: 0, baseY: 6, tilt: 24, amplitude: 5, phase: 0 },
  { offset: 0.25, baseY: 36, tilt: 24, amplitude: 8.5, phase: Math.PI * 0.55 },
  { offset: 0.5, baseY: 70, tilt: 24, amplitude: 9.5, phase: Math.PI * 1.1 },
  { offset: 0.75, baseY: 102, tilt: 24, amplitude: 8, phase: Math.PI * 1.65 },
  { offset: 1, baseY: 128, tilt: 24, amplitude: 0, phase: Math.PI * 2.2 },
];

function buildTopRightWavePolygon(stop: WaveStop): string {
  const samples = 20;
  const points: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const xNorm = i / samples; // 0 (left) to 1 (right)
    const xPct = (xNorm * 100).toFixed(2);
    const crest =
      Math.sin(xNorm * Math.PI * 2.6 + stop.phase) * stop.amplitude +
      Math.cos(xNorm * Math.PI * 4.4 - stop.phase * 0.6) * (stop.amplitude * 0.28);

    // Tilts upward toward the left edge so the wave enters from the top-right button
    const yRaw = stop.baseY - stop.tilt * (1 - xNorm) + crest;
    const yClamped = Math.max(0, Math.min(100, yRaw));
    points.push(`${xPct}% ${yClamped.toFixed(2)}%`);
  }

  return `polygon(0% 0%, 100% 0%, ${points.reverse().join(', ')})`;
}

// Precompute keyframes once at module load so click handler does zero geometry math
const WAVE_KEYFRAMES: Keyframe[] = WAVE_STOPS.map((stop) => ({
  clipPath: buildTopRightWavePolygon(stop),
  offset: stop.offset,
}));

/**
 * Executes an instantaneous zero-buffer liquid wavy theme transition using
 * the native View Transitions API (no full-DOM universal * selector stall).
 */
export function runWavyThemeTransition(
  nextIsDark: boolean,
  applyTheme: (dark: boolean) => void
): void {
  const root = document.documentElement;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = document as DocumentWithTransition;

  const commitDom = () => {
    root.classList.toggle('dark', nextIsDark);
    applyTheme(nextIsDark);
  };

  if (!doc.startViewTransition || prefersReducedMotion) {
    commitDom();
    return;
  }

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      commitDom();
    });
  });

  transition.ready
    .then(() => {
      root.animate(WAVE_KEYFRAMES, {
        duration: 1100,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      });
    })
    .catch(() => {
      // Fallback if pseudo-element animation is skipped by the browser
    });
}

import { flushSync } from 'react-dom';

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/**
 * Computes the origin point for a circular theme reveal from a click event
 * or target element, falling back to the top-right corner of the viewport.
 */
function getTransitionOrigin(source?: { clientX?: number; clientY?: number; currentTarget?: EventTarget | null }): {
  x: number;
  y: number;
} {
  if (typeof window === 'undefined') return { x: 0, y: 0 };
  if (source?.currentTarget instanceof HTMLElement) {
    const rect = source.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  if (typeof source?.clientX === 'number' && typeof source?.clientY === 'number' && (source.clientX > 0 || source.clientY > 0)) {
    return { x: source.clientX, y: source.clientY };
  }
  return { x: window.innerWidth - 40, y: 40 };
}

/**
 * Builds the top-layer luminous GBU Dome outline halo that expands in lockstep
 * with the SVG dome mask revealing the incoming theme.
 */
function ensureDomeHalo(toDark: boolean): HTMLElement {
  const existing = document.getElementById('gbu-dome-halo');
  if (existing) existing.remove();

  const halo = document.createElement('div');
  halo.id = 'gbu-dome-halo';
  halo.setAttribute('aria-hidden', 'true');

  const strokeColor = toDark ? '#F59E0B' : '#FDE047';
  const glowColor = toDark ? 'rgba(99, 102, 241, 0.72)' : 'rgba(234, 88, 12, 0.75)';

  halo.innerHTML = `
    <svg viewBox="0 0 240 240" width="240" height="240" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible;">
      <defs>
        <filter id="gbu-halo-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#gbu-halo-blur)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M120 14 L128 54 H137 L145 74 H158 C196 86 226 122 226 168 C226 206 184 228 120 228 C56 228 14 206 14 168 C14 122 44 86 82 74 H95 L103 54 H112 Z" stroke="${glowColor}" stroke-width="12" fill="none"/>
        <path d="M120 14 L128 54 H137 L145 74 H158 C196 86 226 122 226 168 C226 206 184 228 120 228 C56 228 14 206 14 168 C14 122 44 86 82 74 H95 L103 54 H112 Z" stroke="${strokeColor}" stroke-width="3.6" fill="none"/>
      </g>
    </svg>
  `;

  Object.assign(halo.style, {
    position: 'fixed',
    left: '50%',
    top: '54%',
    width: '240px',
    height: '240px',
    marginLeft: '-120px',
    marginTop: '-120px',
    pointerEvents: 'none',
    opacity: '0',
    viewTransitionName: 'gbu-dome-halo',
    transformOrigin: '50% 54%',
    willChange: 'transform, opacity',
  });

  document.body.appendChild(halo);
  return halo;
}

/**
 * Runs a signature GBU One theme transition: the incoming theme blooms outward
 * in the silhouette of the campus stupa dome & spire via a CSS SVG mask inside
 * the View Transitions API, trailed by a glowing saffron-amber (dawn) or
 * twilight indigo-gold (dusk) dome halo.
 */
export function runThemeTransition(
  applyNextTheme: () => void,
  source?: { clientX?: number; clientY?: number; currentTarget?: EventTarget | null },
  resolveIsDark?: () => boolean,
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    applyNextTheme();
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vtDoc = document as ViewTransitionDocument;

  if (prefersReducedMotion || typeof vtDoc.startViewTransition !== 'function') {
    applyNextTheme();
    return;
  }

  void getTransitionOrigin(source);
  const root = document.documentElement;
  let nextDark = resolveIsDark ? resolveIsDark() : !root.classList.contains('dark');
  const halo = ensureDomeHalo(nextDark);
  root.classList.add('theme-transitioning', 'theme-dome-transition');

  try {
    const transition = vtDoc.startViewTransition(() => {
      flushSync(() => {
        applyNextTheme();
        if (resolveIsDark) {
          nextDark = resolveIsDark();
        }
        root.setAttribute('data-theme', nextDark ? 'dark' : 'light');
        root.classList.toggle('dark', nextDark);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute('content', nextDark ? '#0C0A09' : '#F6F1EA');
        }
        halo.style.opacity = '1';
      });
    });

    void transition.ready
      .then(() => {
        const duration = 760;
        const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

        // 1. Calm depth settle on outgoing theme
        root.animate(
          {
            transform: ['scale(1)', 'scale(0.972)'],
            opacity: [1, 0.8],
          },
          {
            duration,
            easing,
            fill: 'forwards',
            pseudoElement: '::view-transition-old(root)',
          },
        );

        // 2. Signature GBU Stupa Dome SVG mask bloom expanding over full viewport
        root.animate(
          [
            { maskSize: '12vmax 12vmax', WebkitMaskSize: '12vmax 12vmax' } as Keyframe,
            { maskSize: '360vmax 360vmax', WebkitMaskSize: '360vmax 360vmax' } as Keyframe,
          ],
          {
            duration,
            easing,
            fill: 'forwards',
            pseudoElement: '::view-transition-new(root)',
          },
        );

        // 3. Synchronized golden-saffron / twilight dome outline halo
        root.animate(
          {
            transform: ['scale(0.22)', 'scale(4.2)', 'scale(11.5)'],
            opacity: [0.95, 0.88, 0],
          },
          {
            duration,
            easing,
            fill: 'forwards',
            pseudoElement: '::view-transition-new(gbu-dome-halo)',
          },
        );
      })
      .catch(() => {
        // Ignore cancelled transitions during rapid repeated taps
      });

    void transition.finished.finally(() => {
      halo.remove();
      root.classList.remove('theme-transitioning', 'theme-dome-transition');
    });
  } catch {
    halo.remove();
    root.classList.remove('theme-transitioning', 'theme-dome-transition');
    applyNextTheme();
  }
}

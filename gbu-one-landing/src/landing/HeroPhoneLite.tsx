import { AnimatePresence, motion } from 'framer-motion';
import { HERO_SCREENS, type ScreenKey } from './landingData';

interface HeroPhoneLiteProps {
  activeScreen: ScreenKey;
  isDark: boolean;
  onSelectScreen: (key: ScreenKey) => void;
}

/**
 * Lightweight zero-WebGL CSS smartphone preview used on phones, touch devices,
 * reduced-motion users, and WebGL-fallback environments.
 */
export function HeroPhoneLite({
  activeScreen,
  isDark,
  onSelectScreen,
}: HeroPhoneLiteProps) {
  const screen = HERO_SCREENS.find((s) => s.key === activeScreen) ?? HERO_SCREENS[0];
  const src = isDark ? screen.darkSrc : screen.lightSrc;

  return (
    <div className="flex flex-col items-center w-full" data-three-mounted="false">
      <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-2xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 40% 30%, rgba(255, 118, 42, 0.35), rgba(99, 102, 241, 0.22) 60%, transparent 78%)'
              : 'radial-gradient(circle at 40% 30%, rgba(255, 138, 61, 0.34), rgba(99, 102, 241, 0.16) 60%, transparent 78%)',
          }}
        />
        <div className="css-phone-frame relative z-10">
          <div className="css-phone-screen">
            <div className="css-phone-status" aria-hidden="true">
              <div className="css-phone-island" />
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${screen.key}-${isDark ? 'dark' : 'light'}`}
                  src={src}
                  alt={`GBU One ${screen.label} screen`}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0.35, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover object-top block"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Switch phone screen preview"
        className="mt-5 inline-flex items-center gap-1 p-1 rounded-xl border max-w-full overflow-x-auto"
        style={{
          backgroundColor: 'var(--l-surface-strong)',
          borderColor: 'var(--l-border)',
        }}
      >
        {HERO_SCREENS.map((scr) => {
          const active = scr.key === activeScreen;
          return (
            <button
              key={scr.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectScreen(scr.key)}
              className="px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? '#c2410c' : 'transparent',
                color: active ? '#ffffff' : 'var(--l-ink-2)',
              }}
            >
              {scr.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

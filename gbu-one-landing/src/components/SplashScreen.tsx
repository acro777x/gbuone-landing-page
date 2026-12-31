import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark, OfficialSeal } from './UI';

const BRAND_LETTERS = [
  { char: 'G', accent: false },
  { char: 'B', accent: false },
  { char: 'U', accent: false },
  { char: ' ', accent: false },
  { char: 'O', accent: true },
  { char: 'n', accent: true },
  { char: 'e', accent: true },
];

const KAVIROX_LETTERS = ['K', 'a', 'v', 'i', 'r', 'o', 'x'];

export function SplashScreen({
  isDark,
  onFinish,
  onSkip,
}: {
  isDark: boolean;
  onFinish: () => void;
  onSkip?: () => void;
}) {
  // Two clean centered phases: 'brand' (GBU One logo + progress) -> 'credit' (made by Kavirox centered)
  const [phase, setPhase] = useState<'brand' | 'credit'>('brand');

  useEffect(() => {
    const creditTimer = window.setTimeout(() => {
      setPhase('credit');
    }, 1850);

    const finishTimer = window.setTimeout(() => {
      onFinish();
    }, 4100);

    return () => {
      window.clearTimeout(creditTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const bg = isDark ? '#0C0A09' : '#F6F1EA';
  const textMain = isDark ? '#FAF6F2' : '#141210';
  const textMuted = isDark ? 'rgba(250, 246, 242, 0.62)' : 'rgba(20, 18, 16, 0.6)';
  const dotColor = isDark ? 'rgba(252, 186, 116, 0.55)' : 'rgba(194, 65, 12, 0.25)';
  const subtleRing = isDark ? 'rgba(252, 108, 30, 0.28)' : 'rgba(194, 65, 12, 0.18)';

  return (
    <motion.div
      role="status"
      aria-label="Loading GBU One"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none px-6"
      style={{
        backgroundColor: bg,
        backgroundImage: isDark
          ? 'radial-gradient(circle at 50% 44%, rgba(252, 108, 30, 0.22) 0%, rgba(224, 79, 20, 0.08) 32%, transparent 66%), radial-gradient(circle at 82% 84%, rgba(99, 102, 241, 0.12) 0%, transparent 55%)'
          : 'radial-gradient(circle at 50% 44%, rgba(255, 148, 77, 0.28) 0%, rgba(252, 155, 34, 0.12) 34%, transparent 68%), radial-gradient(circle at 18% 82%, rgba(99, 102, 241, 0.12) 0%, transparent 55%)',
      }}
    >
      {/* Subtle warm dot matrix fading smoothly toward edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: isDark ? 0.09 : 0.12,
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 62%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 62%)',
        }}
      />

      <AnimatePresence mode="wait">
        {phase === 'brand' ? (
          <motion.div
            key="stage-brand"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center"
          >
            {/* Authentic GBU One mark with soft saffron ambient halo */}
            <div className="relative flex items-center justify-center mb-6">
              <span
                aria-hidden="true"
                className="splash-halo pointer-events-none absolute w-[164px] h-[164px] rounded-full"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle, rgba(252, 108, 30, 0.34) 0%, rgba(252, 155, 34, 0.1) 48%, transparent 72%)'
                    : 'radial-gradient(circle, rgba(252, 108, 30, 0.24) 0%, rgba(252, 155, 34, 0.08) 48%, transparent 72%)',
                }}
              />
              <span
                aria-hidden="true"
                className="splash-ring-pulse pointer-events-none absolute w-[128px] h-[128px] rounded-full border"
                style={{ borderColor: subtleRing }}
              />
              <motion.div
                initial={{ scale: 0.78, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22, mass: 0.85 }}
                className="relative"
              >
                <LogoMark size={114} isDark={isDark} />
              </motion.div>
            </div>

            {/* Staggered LetterRise wordmark in Poppins Bold */}
            <h1
              className="font-display text-[38px] sm:text-[44px] font-bold tracking-tight flex items-baseline leading-none"
              aria-label="GBU One"
            >
              {BRAND_LETTERS.map((item, idx) =>
                item.char === ' ' ? (
                  <span key={idx} className="inline-block w-[0.26em]" aria-hidden="true" />
                ) : (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.14 + idx * 0.042,
                      duration: 0.44,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${item.accent ? 'shimmer-accent' : ''}`}
                    style={item.accent ? undefined : { color: textMain }}
                  >
                    {item.char}
                  </motion.span>
                ),
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 text-[13.5px] font-medium tracking-[0.01em]"
              style={{ color: textMuted }}
            >
              Everything GBU. One app.
            </motion.p>

            <OfficialSeal />
          </motion.div>
        ) : (
          <motion.div
            key="stage-credit"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center"
          >
            {/* Subtle centered emerald ambient touch */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] font-semibold uppercase mb-2"
              style={{ color: textMuted }}
            >
              made by
            </motion.p>

            <h2
              className="font-kavirox text-[42px] sm:text-[48px] font-bold leading-none inline-flex items-baseline"
              aria-label="Kavirox"
            >
              {KAVIROX_LETTERS.map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + idx * 0.055,
                    duration: 0.52,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="kavirox-emerald inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </h2>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.46, duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-[2.5px] w-[96px] rounded-full origin-center"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #22C55E 50%, transparent 100%)',
                boxShadow: isDark ? '0 0 14px rgba(34, 197, 94, 0.5)' : 'none',
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-[12px] font-medium tracking-[0.04em]"
              style={{ color: textMuted }}
            >
              kavirox.space
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {onSkip ? (
        <button
          type="button"
          onClick={onSkip}
          className="fixed bottom-6 right-6 z-[101] px-3.5 min-h-[34px] rounded-full text-[12.5px] font-semibold cursor-pointer border transition-opacity opacity-70 hover:opacity-100"
          style={{
            backgroundColor: isDark ? 'rgba(28, 25, 23, 0.72)' : 'rgba(255, 251, 245, 0.78)',
            borderColor: subtleRing,
            color: textMuted,
          }}
        >
          Skip
        </button>
      ) : null}
    </motion.div>
  );
}

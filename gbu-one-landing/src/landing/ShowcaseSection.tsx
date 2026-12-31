import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Check } from 'lucide-react';
import { SEED_LEADERBOARD, getAvatarSrc } from '../data/seedData';
import { SHOWCASE_FEATURES, type ShowcaseTabKey } from './landingData';
import { RevealBlock } from './MotionPrimitives';

interface ShowcaseSectionProps {
  isDark: boolean;
}

export function ShowcaseSection({ isDark }: ShowcaseSectionProps) {
  const [activeKey, setActiveKey] = useState<ShowcaseTabKey>('timetable');
  const active = SHOWCASE_FEATURES.find((f) => f.key === activeKey) ?? SHOWCASE_FEATURES[0];
  const imgSrc = isDark && active.darkSrc ? active.darkSrc : active.lightSrc;

  return (
    <section
      id="features"
      className="relative z-10 py-20 md:py-28 scroll-mt-20"
      aria-labelledby="showcase-heading"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--l-accent)' }}>
              Inside the app
            </p>
            <h2
              id="showcase-heading"
              className="l-display text-[32px] md:text-[46px] font-bold leading-[1.08]"
              style={{ color: 'var(--l-ink)' }}
            >
              Built for how campus days actually move.
            </h2>
          </div>
          <p className="text-[15.5px] leading-relaxed max-w-[380px]" style={{ color: 'var(--l-ink-2)' }}>
            Real captures straight from the current GBU One build — cached locally so every screen still opens when hostel or lab Wi-Fi drops.
          </p>
        </RevealBlock>

        {/* Segmented Feature Selector (interactive tabs, single-line controls) */}
        <div
          role="tablist"
          aria-label="Explore GBU One features"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 -mx-1 px-1 pr-8 sm:pr-1 snap-x"
        >
          {SHOWCASE_FEATURES.map((feat) => {
            const selected = feat.key === activeKey;
            return (
              <button
                key={feat.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveKey(feat.key)}
                className="relative px-4 min-h-[42px] rounded-xl text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all"
                style={{
                  backgroundColor: selected ? '#c2410c' : 'var(--l-surface)',
                  borderColor: selected ? '#c2410c' : 'var(--l-border)',
                  color: selected ? '#ffffff' : 'var(--l-ink-2)',
                  boxShadow: selected
                    ? '0 10px 24px -10px rgba(194, 65, 12, 0.55), inset 0 1px 0 rgba(255,255,255,0.28)'
                    : 'none',
                }}
              >
                {feat.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Theater Panel */}
        <div className="l-surface rounded-[28px] p-6 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[13px] font-medium mb-3" style={{ color: 'var(--l-ink-3)' }}>
                    {active.tabLabel}
                  </p>
                  <h3
                    className="l-display text-[28px] md:text-[38px] font-bold leading-[1.12] mb-5"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    {active.headline}
                  </h3>
                  <p
                    className="text-[16px] md:text-[17px] leading-[1.65] max-w-[54ch] mb-8"
                    style={{ color: 'var(--l-ink-2)' }}
                  >
                    {active.body}
                  </p>

                  <ul className="space-y-3 mb-8" aria-label={`${active.tabLabel} highlights`}>
                    {active.details.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-3 text-[15px] font-medium"
                        style={{ color: 'var(--l-ink)' }}
                      >
                        <span
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            backgroundColor: 'var(--l-accent-soft)',
                            color: 'var(--l-accent)',
                          }}
                        >
                          <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Context-specific real proof block on PYQ tab: Contributor Podium */}
                  {active.key === 'pyq' ? (
                    <div
                      className="border-t pt-6 mt-2"
                      style={{ borderColor: 'var(--l-divider)' }}
                    >
                      <div className="flex items-center gap-2 text-[13px] font-semibold mb-4" style={{ color: 'var(--l-ink)' }}>
                        <Award size={15} style={{ color: 'var(--l-accent)' }} aria-hidden="true" />
                        <span>Top contributor pace · 50 pts per approved paper</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 items-end">
                        {[SEED_LEADERBOARD[1], SEED_LEADERBOARD[0], SEED_LEADERBOARD[2]].map(
                          (entry, idx) => {
                            const rank = idx === 1 ? 1 : idx === 0 ? 2 : 3;
                            const heightClass =
                              rank === 1 ? 'pt-5 pb-4' : rank === 2 ? 'pt-4 pb-3' : 'pt-3 pb-3';
                            return (
                              <div
                                key={entry.id}
                                className={`l-surface-plain rounded-2xl px-3 ${heightClass} flex flex-col items-center text-center`}
                                style={{
                                  borderColor:
                                    rank === 1 ? 'var(--l-accent-border)' : 'var(--l-border)',
                                }}
                              >
                                <span
                                  className="l-mono text-[11px] font-semibold mb-2"
                                  style={{
                                    color:
                                      rank === 1 ? 'var(--l-accent)' : 'var(--l-ink-3)',
                                  }}
                                >
                                  #{rank}
                                </span>
                                <img
                                  src={getAvatarSrc(entry.avatarId)}
                                  alt={entry.name}
                                  referrerPolicy="no-referrer"
                                  className="w-11 h-11 rounded-full object-cover mb-2 border"
                                  style={{ borderColor: 'var(--l-border-glass)' }}
                                />
                                <span
                                  className="text-[12.5px] font-bold leading-tight truncate max-w-full"
                                  style={{ color: 'var(--l-ink)' }}
                                >
                                  {entry.name.split(' ')[0]}
                                </span>
                                <span
                                  className="l-mono text-[11.5px] mt-0.5"
                                  style={{ color: 'var(--l-ink-2)' }}
                                >
                                  {entry.points} pts
                                </span>
                              </div>
                            );
                          },
                        )}
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Crisp Real App Screenshot in CSS Device Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[278px] md:max-w-[292px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full opacity-55 blur-3xl"
                  style={{
                    background: isDark
                      ? 'radial-gradient(circle, rgba(255, 118, 42, 0.25), rgba(99, 102, 241, 0.2) 60%, transparent 78%)'
                      : 'radial-gradient(circle, rgba(255, 138, 61, 0.26), rgba(99, 102, 241, 0.14) 60%, transparent 78%)',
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
                          key={`${active.key}-${isDark ? 'd' : 'l'}`}
                          src={imgSrc}
                          alt={`GBU One ${active.tabLabel} screenshot`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          initial={{ opacity: 0.25, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0.25, y: -6 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full h-full object-cover object-top block"
                        />
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { type MouseEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BellRing,
  Check,
  FileText,
  IdCard,
  Moon,
  Sun,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { APP_CONFIG, computePapersToOvertake } from './landingData';
import {
  EDITORIAL_EASE,
  RevealBlock,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

interface CampusBentoSectionProps {
  isDark: boolean;
  onToggleTheme: (event?: MouseEvent<HTMLButtonElement>) => void;
}

const OFFLINE_ITEMS = [
  { label: 'Today’s timetable', detail: 'SQLite local cache' },
  { label: 'Saved circulars', detail: 'PDFs kept on device' },
  { label: 'Student ID & Mess card', detail: 'Never leaves your phone' },
  { label: 'Opened PYQ papers', detail: 'Instant offline reader' },
];

export function CampusBentoSection({ isDark, onToggleTheme }: CampusBentoSectionProps) {
  const [offlineSim, setOfflineSim] = useState(true);
  const [roomShiftOn, setRoomShiftOn] = useState(true);
  const [paperCount, setPaperCount] = useState(6);

  const earnedPoints = paperCount * APP_CONFIG.pointsPerApprovedPaper;
  const papersNeededTotal = computePapersToOvertake(0);
  const papersRemaining = computePapersToOvertake(earnedPoints);
  const overtakesExamCell = earnedPoints > APP_CONFIG.adminSeedPoints;

  return (
    <section
      id="toolkit"
      className="relative z-10 py-20 md:py-24 scroll-mt-20 border-t"
      style={{ borderColor: 'var(--l-divider)' }}
      aria-labelledby="bento-heading"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--l-accent)' }}>
              Built for real campus limits
            </p>
            <h2
              id="bento-heading"
              className="l-display text-[32px] md:text-[46px] font-bold leading-[1.08]"
              style={{ color: 'var(--l-ink)' }}
            >
              Try the details before you install.
            </h2>
          </div>
          <p className="text-[15.5px] leading-relaxed max-w-[360px]" style={{ color: 'var(--l-ink-2)' }}>
            Toggle basement mode, test the Dawn &amp; Dusk theme, inspect room-shift alerts, and calculate your PYQ contributor climb right here.
          </p>
        </RevealBlock>

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-5" stagger={0.07}>
          {/* Tile 1 (Wide): Offline Basement Simulator */}
          <StaggerItem className="lg:col-span-7">
            <SpotlightCard className="l-surface rounded-[28px] p-6 md:p-8 h-full flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3
                    className="l-display text-[22px] md:text-[26px] font-bold leading-snug mb-2"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    Basement dead-zone ready
                  </h3>
                  <p className="text-[14.5px] leading-relaxed max-w-[44ch]" style={{ color: 'var(--l-ink-2)' }}>
                    Every core screen loads from local device storage first, then refreshes silently once signal returns.
                  </p>
                </div>
                <div
                  role="group"
                  aria-label="Simulate connection state"
                  className="inline-flex items-center p-1 rounded-xl border shrink-0 self-start"
                  style={{
                    backgroundColor: 'var(--l-surface-subtle)',
                    borderColor: 'var(--l-border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOfflineSim(false)}
                    aria-pressed={!offlineSim}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-[12.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: !offlineSim ? 'var(--l-surface-strong)' : 'transparent',
                      color: !offlineSim ? 'var(--l-ink)' : 'var(--l-ink-3)',
                    }}
                  >
                    <Wifi size={14} aria-hidden="true" />
                    <span>Wi-Fi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOfflineSim(true)}
                    aria-pressed={offlineSim}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-[12.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: offlineSim ? '#c2410c' : 'transparent',
                      color: offlineSim ? '#ffffff' : 'var(--l-ink-3)',
                    }}
                  >
                    <WifiOff size={14} aria-hidden="true" />
                    <span>0 bars</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFLINE_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={false}
                    animate={{
                      opacity: 1,
                      scale: offlineSim ? 1 : 0.995,
                    }}
                    transition={{ duration: 0.25, delay: idx * 0.03 }}
                    className="l-surface-plain rounded-2xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold truncate" style={{ color: 'var(--l-ink)' }}>
                        {item.label}
                      </div>
                      <div className="text-[12px] truncate" style={{ color: 'var(--l-ink-3)' }}>
                        {offlineSim ? item.detail : 'Synced & cached locally'}
                      </div>
                    </div>
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.14)',
                        color: 'var(--l-success)',
                      }}
                    >
                      <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Tile 2: Interactive Dawn <-> Dusk Living Gradient Card */}
          <StaggerItem className="lg:col-span-5">
            <SpotlightCard
              className="l-surface rounded-[28px] p-6 md:p-8 h-full flex flex-col justify-between gap-6 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-all duration-500"
                style={{
                  background: isDark
                    ? 'linear-gradient(155deg, rgba(252,108,30,0.22) 0%, rgba(17,19,38,0.92) 55%, rgba(99,102,241,0.28) 100%)'
                    : 'linear-gradient(155deg, rgba(255,146,72,0.26) 0%, rgba(255,248,238,0.94) 55%, rgba(129,140,248,0.22) 100%)',
                }}
              />
              <div className="relative z-10">
                <h3
                  className="l-display text-[22px] md:text-[26px] font-bold leading-snug mb-2"
                  style={{ color: 'var(--l-ink)' }}
                >
                  Dawn &amp; Dusk colour fade
                </h3>
                <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                  Switch between warm morning saffron for sunlit walks and calm twilight indigo for late-night exam prep.
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-4">
                <div
                  className="h-3 w-full rounded-full overflow-hidden border"
                  style={{
                    borderColor: 'var(--l-border)',
                    background: isDark
                      ? 'linear-gradient(90deg, #ff6a2b 0%, #f59e0b 38%, #4f46e5 78%, #1e1b4b 100%)'
                      : 'linear-gradient(90deg, #ff8a3d 0%, #fbbf24 38%, #e2e8f0 74%, #6366f1 100%)',
                  }}
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="l-mono text-[12.5px] font-medium" style={{ color: 'var(--l-ink-2)' }}>
                    {isDark ? 'Dusk · #0C0A09 → #1E1B4B' : 'Dawn · #FAF5EE → #EFF2F8'}
                  </span>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="btn-premium-secondary !min-h-[40px] !px-3.5 !text-[13px]"
                  >
                    {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
                    <span>{isDark ? 'Try Dawn' : 'Try Dusk'}</span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Tile 3: Pre-Class Alarm & Room-Shift Alert */}
          <StaggerItem className="lg:col-span-5">
            <SpotlightCard className="l-surface rounded-[28px] p-6 md:p-8 h-full flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    className="l-display text-[22px] md:text-[26px] font-bold leading-snug mb-2"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    Room shifts caught early
                  </h3>
                  <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                    A {APP_CONFIG.alarmLeadMinutes}-minute heads-up highlights changed rooms in amber before you walk across campus.
                  </p>
                </div>
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'var(--l-accent-soft)', color: 'var(--l-accent)' }}
                >
                  <BellRing size={19} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div
                  className="rounded-2xl p-4 border transition-colors"
                  style={{
                    backgroundColor: roomShiftOn
                      ? isDark
                        ? 'rgba(245, 158, 11, 0.14)'
                        : 'rgba(254, 243, 199, 0.78)'
                      : 'var(--l-surface-strong)',
                    borderColor: roomShiftOn
                      ? 'rgba(217, 119, 6, 0.42)'
                      : 'var(--l-border)',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={roomShiftOn ? 'shifted' : 'regular'}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="l-mono text-[12px] font-bold"
                          style={{ color: roomShiftOn ? '#b45309' : 'var(--l-ink-3)' }}
                        >
                          {roomShiftOn ? 'ROOM SHIFTED · 10 MIN LEFT' : 'REGULAR SLOT · 10 MIN LEFT'}
                        </span>
                      </div>
                      <div className="text-[15px] font-bold" style={{ color: 'var(--l-ink)' }}>
                        CSE205 · Database Management
                      </div>
                      <div className="text-[13px] mt-0.5" style={{ color: 'var(--l-ink-2)' }}>
                        {roomShiftOn
                          ? 'Moved from LL102 to ICT-Conf Hall for today.'
                          : 'Scheduled in LL102 · Lecture Hall Block'}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setRoomShiftOn((prev) => !prev)}
                  className="self-start text-[13px] font-semibold cursor-pointer hover:underline underline-offset-4"
                  style={{ color: 'var(--l-accent)' }}
                >
                  {roomShiftOn ? 'Preview regular slot' : 'Simulate room-shift alert'}
                </button>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Tile 4 (Wide): Interactive PYQ Podium Calculator (21-paper rule) */}
          <StaggerItem className="lg:col-span-7">
            <SpotlightCard className="l-surface rounded-[28px] p-6 md:p-8 h-full flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3
                    className="l-display text-[22px] md:text-[26px] font-bold leading-snug mb-2"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    Interactive PYQ podium math
                  </h3>
                  <p className="text-[14.5px] leading-relaxed max-w-[46ch]" style={{ color: 'var(--l-ink-2)' }}>
                    Upload missing scans even as a guest. Each approved paper adds +{APP_CONFIG.pointsPerApprovedPaper} pts — {papersNeededTotal} approved papers overtakes the {APP_CONFIG.adminSeedPoints.toLocaleString()} pt exam-cell seed.
                  </p>
                </div>
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(99, 102, 241, 0.14)', color: 'var(--l-indigo)' }}
                >
                  <FileText size={19} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-end justify-between gap-4 flex-wrap">
                  <div>
                    <span className="text-[12.5px] font-medium block" style={{ color: 'var(--l-ink-3)' }}>
                      Approved papers uploaded
                    </span>
                    <motion.span
                      key={paperCount}
                      initial={{ opacity: 0.6, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                      className="l-display l-mono inline-block text-[26px] md:text-[30px] font-bold leading-tight"
                      style={{ color: 'var(--l-ink)' }}
                    >
                      {paperCount} {paperCount === 1 ? 'paper' : 'papers'}
                    </motion.span>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[12.5px] font-medium block" style={{ color: 'var(--l-ink-3)' }}>
                      Your contributor score
                    </span>
                    <motion.span
                      key={earnedPoints}
                      initial={{ scale: 0.94, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                      className="l-display l-mono inline-block text-[26px] md:text-[30px] font-bold leading-tight"
                      style={{ color: overtakesExamCell ? 'var(--l-success)' : 'var(--l-accent)' }}
                    >
                      {earnedPoints.toLocaleString()} pts
                    </motion.span>
                  </div>
                </div>

                {/* Unified interactive progress track + slider + exact #1 marker tick at 21/25 (84%) */}
                <div className="relative pt-6 pb-1">
                  <div
                    className="pointer-events-none absolute top-0 flex flex-col items-center -translate-x-1/2"
                    style={{ left: `${(papersNeededTotal / 25) * 100}%` }}
                  >
                    <span
                      className="l-mono text-[10.5px] font-bold whitespace-nowrap"
                      style={{ color: overtakesExamCell ? 'var(--l-success)' : 'var(--l-indigo)' }}
                    >
                      #1 · {papersNeededTotal}
                    </span>
                    <span
                      className="w-px h-2.5 mt-0.5 rounded-full"
                      style={{ backgroundColor: overtakesExamCell ? 'var(--l-success)' : 'var(--l-indigo)' }}
                    />
                  </div>

                  <div className="relative h-5 flex items-center">
                    <div
                      className="absolute inset-x-0 h-2.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: 'var(--l-surface-subtle)' }}
                    >
                      <motion.div
                        className="h-full w-full rounded-full origin-left"
                        initial={false}
                        animate={{ scaleX: Math.min(1, paperCount / 25) }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        style={{
                          background: overtakesExamCell
                            ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                            : 'linear-gradient(90deg, #ff6a2b 0%, #f59e0b 55%, #6366f1 100%)',
                        }}
                      />
                    </div>
                    <label className="sr-only" htmlFor="pyq-paper-slider">
                      Number of approved question papers
                    </label>
                    <input
                      id="pyq-paper-slider"
                      type="range"
                      min={0}
                      max={25}
                      value={paperCount}
                      onChange={(e) => setPaperCount(Number(e.target.value))}
                      className="l-range-slider relative z-10 w-full cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium"
                    style={{ color: overtakesExamCell ? 'var(--l-success)' : 'var(--l-ink-2)' }}
                  >
                    <IdCard size={14} aria-hidden="true" />
                    <span>
                      {overtakesExamCell
                        ? 'You pass the exam-cell seed at #1.'
                        : `${papersRemaining} more approved ${papersRemaining === 1 ? 'paper' : 'papers'} to reach #1.`}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5" role="group" aria-label="Quick paper presets">
                    {[6, 15, 21].map((preset) => {
                      const active = paperCount === preset;
                      const activeBg =
                        active && overtakesExamCell ? '#059669' : active ? '#c2410c' : 'var(--l-surface-strong)';
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setPaperCount(preset)}
                          className="l-mono px-2.5 min-h-[30px] rounded-lg text-[11.5px] font-semibold border cursor-pointer transition-colors"
                          style={{
                            backgroundColor: activeBg,
                            borderColor: active ? activeBg : 'var(--l-border)',
                            color: active ? '#ffffff' : 'var(--l-ink-2)',
                          }}
                        >
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { AlarmClock, ArrowRightLeft, BookOpen, Lock } from 'lucide-react';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

const TIMELINE_MOMENTS = [
  {
    time: '08:20',
    period: 'Morning',
    title: 'Leave the hostel knowing the exact room',
    body: 'Your pre-class alarm fires 10 minutes early with course code, faculty name, and lecture block — no frantic group-chat scrolling on the stairs.',
    icon: AlarmClock,
    accent: '#c2410c',
  },
  {
    time: '10:15',
    period: 'Mid-day',
    title: 'Catch room shifts before the walk',
    body: 'When a morning slot moves to a lab or conference hall, the amber note surfaces directly on Home and your timetable strip.',
    icon: ArrowRightLeft,
    accent: '#d97706',
  },
  {
    time: '14:30',
    period: 'Afternoon',
    title: 'Gate, mess, and basement labs stay instant',
    body: 'Open your Student ID or Mess Card offline from local storage — zero cloud uploads, zero spinning loader when network drops to zero bars.',
    icon: Lock,
    accent: '#059669',
  },
  {
    time: '21:00',
    period: 'Night',
    title: 'Revise late with past papers in Dusk mode',
    body: 'Filter Mid Sem, End Sem, and Back Papers by school and semester in calm twilight indigo, with PDFs cached right on your phone.',
    icon: BookOpen,
    accent: '#4f46e5',
  },
];

export function DayTimelineSection() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [railBounds, setRailBounds] = useState<{ top: number; height: number } | null>(null);

  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 72%', 'end 88%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const clipBottomPct = useTransform(smoothProgress, [0, 1], [100, 0]);
  const clipPath = useMotionTemplate`inset(0% 0% ${clipBottomPct}% 0%)`;

  useLayoutEffect(() => {
    const container = railRef.current;
    if (!container) return;

    const measure = () => {
      const firstDot = dotRefs.current[0];
      const lastDot = dotRefs.current[TIMELINE_MOMENTS.length - 1];
      if (!firstDot || !lastDot) return;

      const cRect = container.getBoundingClientRect();
      const fRect = firstDot.getBoundingClientRect();
      const lRect = lastDot.getBoundingClientRect();
      const top = fRect.top + fRect.height / 2 - cRect.top;
      const bottom = lRect.top + lRect.height / 2 - cRect.top;
      if (bottom > top) {
        setRailBounds({ top, height: bottom - top });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <section
      id="campus-day"
      className="relative z-10 py-20 md:py-28 scroll-mt-20 border-t overflow-hidden"
      style={{ borderColor: 'var(--l-divider)' }}
      aria-labelledby="day-timeline-heading"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <RevealBlock className="max-w-[640px] mb-12 md:mb-16">
          <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--l-accent)' }}>
            Dawn to dusk on campus
          </p>
          <h2
            id="day-timeline-heading"
            className="l-display text-[32px] md:text-[46px] font-bold leading-[1.08] mb-4"
            style={{ color: 'var(--l-ink)' }}
          >
            One quiet timeline from first lecture to night study.
          </h2>
          <p className="text-[16px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
            Scroll through how GBU One stays out of the way while keeping the right campus detail ready at the right hour.
          </p>
        </RevealBlock>

        <div ref={railRef} className="relative flex flex-col gap-7 md:gap-10">
          {/* Exact-measured rail spans pixel-center of dot 1 to dot 4 on every viewport (zero stray stubs!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2px] rounded-full"
            style={{
              top: railBounds ? `${railBounds.top}px` : '62px',
              height: railBounds ? `${railBounds.height}px` : 'calc(100% - 140px)',
              backgroundColor: 'var(--l-divider)',
            }}
          >
            {/* Unsquished gradient fill revealed via clip-path so every color stays beside its matching dot */}
            <motion.div
              className="w-full h-full rounded-full"
              style={{
                clipPath: prefersReduced ? 'inset(0% 0% 0% 0%)' : clipPath,
                background:
                  'linear-gradient(180deg, #c2410c 0%, #d97706 33%, #059669 66%, #4f46e5 100%)',
              }}
            />
          </div>

          {TIMELINE_MOMENTS.map((moment, idx) => {
            const Icon = moment.icon;
            const isRight = idx % 2 === 1;
            return (
              <div
                key={moment.time}
                className="relative grid grid-cols-1 md:grid-cols-2 items-center pl-12 md:pl-0"
              >
                {/* Milestone Node Dot perfectly centered on the rail */}
                <div
                  ref={(el) => {
                    dotRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="absolute left-[10px] md:left-1/2 md:-translate-x-1/2 top-[52px] md:top-1/2 md:-translate-y-1/2 w-5 h-5 z-10 flex items-center justify-center"
                >
                  <motion.div
                    initial={prefersReduced ? undefined : { scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                    className="w-5 h-5 rounded-full flex items-center justify-center border-2"
                    style={{
                      backgroundColor: 'var(--l-surface-strong)',
                      borderColor: moment.accent,
                      boxShadow: `0 0 0 4px var(--l-bg), 0 0 18px ${moment.accent}4D`,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: moment.accent }}
                    />
                  </motion.div>
                </div>

                {/* Desktop horizontal connector hairline linking card to center dot */}
                <div
                  aria-hidden="true"
                  className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] w-10 ${
                    isRight ? 'left-1/2 ml-[10px]' : 'right-1/2 mr-[10px]'
                  }`}
                  style={{
                    background: isRight
                      ? `linear-gradient(90deg, ${moment.accent}, var(--l-divider))`
                      : `linear-gradient(270deg, ${moment.accent}, var(--l-divider))`,
                  }}
                />

                {/* Animated card alternating cleanly left/right on desktop */}
                <motion.div
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, x: isRight ? 24 : -24, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className={isRight ? 'md:col-start-2 md:pl-12' : 'md:col-start-1 md:pr-12'}
                >
                  <div
                    className="l-surface l-stat-tile rounded-2xl p-6 md:p-7"
                    style={{
                      ['--stat-accent' as string]: moment.accent,
                      ['--stat-accent-border' as string]: `${moment.accent}66`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className="l-mono text-[14px] font-bold"
                          style={{ color: moment.accent }}
                        >
                          {moment.time}
                        </span>
                        <span
                          className="text-[12px] font-medium"
                          style={{ color: 'var(--l-ink-3)' }}
                        >
                          {moment.period}
                        </span>
                      </div>
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${moment.accent}1A`,
                          color: moment.accent,
                        }}
                      >
                        <Icon size={17} aria-hidden="true" />
                      </span>
                    </div>
                    <h3
                      className="l-display text-[20px] md:text-[22px] font-bold leading-snug mb-2"
                      style={{ color: 'var(--l-ink)' }}
                    >
                      {moment.title}
                    </h3>
                    <p
                      className="text-[14.5px] leading-relaxed"
                      style={{ color: 'var(--l-ink-2)' }}
                    >
                      {moment.body}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

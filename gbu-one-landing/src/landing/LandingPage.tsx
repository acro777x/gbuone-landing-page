import {
  type MouseEvent,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  AlarmClock,
  ArrowDown,
  BellRing,
  BookOpen,
  Building2,
  Check,
  Download,
  Globe,
  Mail,
  MessageSquare,
  Users,
  WifiOff,
} from 'lucide-react';
import { SplashScreen } from '../components/SplashScreen';
import { LogoMark, ThemeToggleButton } from '../components/UI';
import { TIMETABLE_BY_SCHOOL } from '../data/seedData';
import { useAppStore } from '../store/useAppStore';
import { findNextSlot } from '../utils/schedule';
import { runThemeTransition } from '../utils/themeTransition';
import { CampusBentoSection } from './CampusBentoSection';
import { DayTimelineSection } from './DayTimelineSection';
import { HeroPhoneLite } from './HeroPhoneLite';
import { InstallPrivacyFaq } from './InstallPrivacyFaq';
import {
  CountUpValue,
  RevealBlock,
  ScrollProgressRail,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { SchoolPickerSection } from './SchoolPickerSection';
import { ShowcaseSection } from './ShowcaseSection';
import {
  APP_CONFIG,
  HERO_SCREENS,
  type ScreenKey,
  detectVisitorPlatform,
  formatMinutesCountdown,
  shouldEnableDesktop3D,
} from './landingData';
import './landing.css';

// Lazy-loaded strictly on qualifying desktop browsers — phones never download or mount Three.js
const HeroPhone3D = lazy(() => import('./HeroPhone3D'));

function shouldSkipLandingSplash(): boolean {
  if (typeof window === 'undefined') return true;
  if (new URLSearchParams(window.location.search).get('nosplash') === '1') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const FRICTION_ITEMS = [
  {
    label: 'WhatsApp groups',
    detail: 'Timetable updates, fee deadlines, and room changes buried under hundreds of forwarded messages.',
    Icon: MessageSquare,
  },
  {
    label: 'Separate portals',
    detail: 'Hunting through slow PDF links across university pages just to check a date sheet or circular.',
    Icon: Globe,
  },
  {
    label: 'Basement dead zones',
    detail: 'Opening the next lecture room right when hostel or lab mobile data drops to zero bars.',
    Icon: WifiOff,
  },
];

function computeDesktop3DEligibility(): boolean {
  if (typeof window === 'undefined') return false;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice =
    window.matchMedia('(hover: none)').matches ||
    navigator.maxTouchPoints > 0;
  return shouldEnableDesktop3D({
    viewportWidth: window.innerWidth,
    hasFinePointer,
    prefersReducedMotion,
    isTouchDevice,
  });
}

export function LandingPage() {
  const { themeMode, setThemeMode } = useAppStore();
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  );
  const [showSplash, setShowSplash] = useState(() => !shouldSkipLandingSplash());
  const [activeScreen, setActiveScreen] = useState<ScreenKey>('home');
  const [desktop3DEnabled, setDesktop3DEnabled] = useState<boolean>(false);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const platform = useMemo(() => {
    if (typeof navigator === 'undefined') return 'desktop';
    return detectVisitorPlatform(navigator.userAgent);
  }, []);

  const isDark = themeMode === 'dark' || (themeMode === 'system' && systemDark);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0C0A09' : '#FAF5EE');
    }
  }, [isDark]);

  // Evaluate desktop-only Three.js gate once the splash clears (and on viewport/motion changes)
  useEffect(() => {
    if (showSplash || typeof window === 'undefined') return;
    const evaluate = () => setDesktop3DEnabled(computeDesktop3DEligibility());
    evaluate();

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: fine)');
    window.addEventListener('resize', evaluate);
    motionMq.addEventListener('change', evaluate);
    pointerMq.addEventListener('change', evaluate);

    return () => {
      window.removeEventListener('resize', evaluate);
      motionMq.removeEventListener('change', evaluate);
      pointerMq.removeEventListener('change', evaluate);
    };
  }, [showSplash]);

  // Refresh next-class countdown once per minute
  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const handleFinishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const handleToggleTheme = (event?: MouseEvent<HTMLButtonElement>) => {
    const nextDark = !isDark;
    runThemeTransition(
      () => setThemeMode(nextDark ? 'dark' : 'light'),
      event,
      () => nextDark,
    );
  };

  const nextSlotInfo = useMemo(() => {
    const slots = TIMETABLE_BY_SCHOOL.SOICT ?? TIMETABLE_BY_SCHOOL.DEFAULT;
    return findNextSlot(slots, new Date(nowTick));
  }, [nowTick]);

  const activeScreenMeta =
    HERO_SCREENS.find((s) => s.key === activeScreen) ?? HERO_SCREENS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="gbu-landing">
        {/* Authentic GBU One -> made by Kavirox splash animation.
            Mount the heavy landing page only after the splash is dismissed so
            glass blur layers, Three.js and scroll animations never compete
            with the splash frames on low-end phones. */}
        {showSplash ? (
          <SplashScreen
            isDark={isDark}
            onFinish={handleFinishSplash}
            onSkip={handleFinishSplash}
          />
        ) : null}

        {showSplash ? null : (
          <>
        {/* Strict 3-Zone Header: Brand | 4 Links | 1 Primary CTA */}
        <header
          className="sticky top-0 z-40 border-b backdrop-blur-xl"
          style={{
            backgroundColor: 'var(--l-header-bg)',
            borderColor: 'var(--l-divider)',
          }}
        >
          <div className="max-w-[1160px] mx-auto px-5 md:px-8 h-[68px] flex items-center justify-between gap-4">
            {/* Zone 1: Brand mark + wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg"
            >
              <LogoMark size={30} isDark={isDark} />
              <span
                className="l-display text-[18px] font-bold tracking-tight"
                style={{ color: 'var(--l-ink)' }}
              >
                GBU One
              </span>
            </a>

            {/* Zone 2: Clean nav links (desktop/tablet) */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-[14px] font-medium"
            >
              <a href="#features" className="l-nav-link">
                Features
              </a>
              <a href="#schools" className="l-nav-link">
                Schools
              </a>
              <a href="#install" className="l-nav-link">
                Install
              </a>
              <a href="#faq" className="l-nav-link">
                FAQ
              </a>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              {platform === 'ios' ? (
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="btn-premium-primary !min-h-[40px] !px-4 !text-[13.5px]"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Contact</span>
                </a>
              ) : (
                <a
                  href="#download"
                  className="btn-premium-primary !min-h-[40px] !px-4 !text-[13.5px]"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download</span>
                </a>
              )}
            </div>
          </div>
          <ScrollProgressRail />
        </header>

        <main id="top" className="relative z-10">
          {/* HERO */}
          <section
            className="pt-8 pb-14 md:pt-12 md:pb-16 lg:min-h-[calc(100svh-68px)] lg:py-10 flex items-center"
            aria-labelledby="hero-heading"
          >
            <div className="w-full max-w-[1160px] mx-auto px-5 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                {/* Left Column: Clear Copy, Dawn/Dusk Switch, Single Dominant CTA */}
                <div className="lg:col-span-6 flex flex-col items-start">
                  <div className="flex items-center gap-3.5 mb-7">
                    <ThemeToggleButton isDark={isDark} onToggle={handleToggleTheme} />
                    <span
                      className="text-[13px] font-medium whitespace-nowrap"
                      style={{ color: 'var(--l-ink-3)' }}
                    >
                      {isDark ? 'Dusk theme' : 'Dawn theme'}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-px"
                      style={{ backgroundColor: 'var(--l-divider)' }}
                    />
                    <a
                      href={APP_CONFIG.makerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap hover:underline underline-offset-4"
                      style={{ color: 'var(--l-ink-3)' }}
                    >
                      <span>Made by</span>
                      <span
                        className="font-kavirox font-bold"
                        style={{ color: isDark ? '#4ADE80' : '#15803D' }}
                      >
                        {APP_CONFIG.makerName}
                      </span>
                    </a>
                  </div>

                  <motion.h1
                    id="hero-heading"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="l-display text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold leading-[1.03] mb-5"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    Know where your next class is.
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[16.5px] sm:text-[18px] leading-[1.6] max-w-[46ch] mb-7"
                    style={{ color: 'var(--l-ink-2)' }}
                  >
                    Timetable, campus circulars, exam date sheets, and 841+ subjects of past papers — cached offline on your phone so nothing stalls when Wi-Fi drops.
                  </motion.p>

                  {/* Primary Action Group */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-5"
                  >
                    {platform === 'ios' ? (
                      <>
                        <a
                          href={`mailto:${APP_CONFIG.contactEmail}`}
                          className="btn-premium-primary"
                        >
                          <Mail size={17} aria-hidden="true" />
                          <span>{APP_CONFIG.contactEmail}</span>
                        </a>
                        <a href="#features" className="btn-premium-secondary">
                          <span>Explore features</span>
                        </a>
                      </>
                    ) : (
                      <>
                        <a
                          href={APP_CONFIG.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-premium-primary"
                        >
                          <Download size={17} aria-hidden="true" />
                          <span>Download for Android</span>
                        </a>
                        <a href="#features" className="btn-premium-secondary">
                          <span>Explore features</span>
                        </a>
                      </>
                    )}
                  </motion.div>

                  {/* Quiet unboxed metadata line */}
                  <p
                    className="text-[13.5px] mb-7"
                    style={{ color: 'var(--l-ink-3)' }}
                  >
                    {platform === 'ios'
                      ? `Android only right now · v${APP_CONFIG.version} · ${APP_CONFIG.contactEmail}`
                      : `Free · v${APP_CONFIG.version} · ${APP_CONFIG.apkSize} · No sign-up required`}
                  </p>

                  {/* Live screen-context note + next-class sample ticker (plain hairline, no pill boxes) */}
                  <div
                    className="w-full max-w-[460px] pt-5 border-t flex flex-col gap-3"
                    style={{ borderColor: 'var(--l-divider)' }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreenMeta.key}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-1"
                      >
                        <span
                          className="text-[13px] font-semibold"
                          style={{ color: 'var(--l-accent)' }}
                        >
                          Showing: {activeScreenMeta.label} — {activeScreenMeta.title}
                        </span>
                        <span
                          className="text-[13.5px] leading-relaxed"
                          style={{ color: 'var(--l-ink-2)' }}
                        >
                          {activeScreenMeta.caption}
                        </span>
                      </motion.div>
                    </AnimatePresence>

                    {nextSlotInfo ? (
                      <div
                        className="flex items-center gap-2 text-[12.5px] pt-1"
                        style={{ color: 'var(--l-ink-3)' }}
                      >
                        <BellRing
                          size={13}
                          style={{ color: 'var(--l-accent)' }}
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          Sample next class:{' '}
                          <strong className="font-semibold" style={{ color: 'var(--l-ink)' }}>
                            {nextSlotInfo.slot.subjectCode}
                          </strong>{' '}
                          · {nextSlotInfo.slot.room}
                        </span>
                        <span
                          className="l-mono ml-auto shrink-0 font-semibold"
                          style={{ color: 'var(--l-accent)' }}
                        >
                          {nextSlotInfo.progressPercent > 0
                            ? 'Live now'
                            : formatMinutesCountdown(nextSlotInfo.minutesUntil)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Right Column: Interactive 3D Phone on Desktop ONLY; Zero-WebGL Phone on Mobile */}
                <div className="lg:col-span-6 flex items-center justify-center">
                  {desktop3DEnabled ? (
                    <Suspense
                      fallback={
                        <HeroPhoneLite
                          activeScreen={activeScreen}
                          isDark={isDark}
                          onSelectScreen={setActiveScreen}
                        />
                      }
                    >
                      <HeroPhone3D
                        activeScreen={activeScreen}
                        isDark={isDark}
                        onSelectScreen={setActiveScreen}
                      />
                    </Suspense>
                  ) : (
                    <HeroPhoneLite
                      activeScreen={activeScreen}
                      isDark={isDark}
                      onSelectScreen={setActiveScreen}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Animated Facts Strip (selected focus section — glass tiles, zero-rerender spring counters, hover sheen) */}
          <section
            aria-label="GBU One at a glance"
            className="relative py-10 md:py-12 border-y"
            style={{ borderColor: 'var(--l-divider)' }}
          >
            <StaggerGroup
              className="max-w-[1160px] mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5"
              stagger={0.08}
            >
              {[
                {
                  value: APP_CONFIG.subjectCount,
                  suffix: '+',
                  label: 'Subjects in PYQ library',
                  sub: 'Mid Sem, End Sem & Back',
                  accent: '#c2410c',
                  soft: 'rgba(234, 88, 12, 0.12)',
                  border: 'rgba(234, 88, 12, 0.36)',
                  Icon: BookOpen,
                },
                {
                  value: APP_CONFIG.schoolCount,
                  suffix: '',
                  label: 'GBU schools supported',
                  sub: 'Tailored feeds & accents',
                  accent: '#4f46e5',
                  soft: 'rgba(99, 102, 241, 0.13)',
                  border: 'rgba(99, 102, 241, 0.36)',
                  Icon: Building2,
                },
                {
                  value: APP_CONFIG.avatarCount,
                  suffix: '',
                  label: 'Bundled student avatars',
                  sub: 'Offline inside the APK',
                  accent: '#059669',
                  soft: 'rgba(16, 185, 129, 0.13)',
                  border: 'rgba(16, 185, 129, 0.36)',
                  Icon: Users,
                },
                {
                  value: APP_CONFIG.alarmLeadMinutes,
                  suffix: ' min',
                  label: 'Pre-class alarm lead',
                  sub: 'Room shifts shown early',
                  accent: '#d97706',
                  soft: 'rgba(245, 158, 11, 0.14)',
                  border: 'rgba(245, 158, 11, 0.36)',
                  Icon: AlarmClock,
                },
              ].map((stat) => {
                const Icon = stat.Icon;
                return (
                  <StaggerItem key={stat.label}>
                    <div
                      className="l-surface l-stat-tile rounded-2xl p-5 md:p-6 h-full flex flex-col justify-between gap-4"
                      style={{
                        ['--stat-accent' as string]: stat.accent,
                        ['--stat-accent-border' as string]: stat.border,
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className="l-display l-mono text-[24px] sm:text-[30px] md:text-[38px] font-bold leading-none tracking-tight whitespace-nowrap"
                          style={{ color: 'var(--l-ink)' }}
                        >
                          <CountUpValue value={stat.value} suffix={stat.suffix} />
                        </div>
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: stat.soft, color: stat.accent }}
                        >
                          <Icon size={17} aria-hidden="true" />
                        </span>
                      </div>
                      <div>
                        <div
                          className="text-[14px] font-semibold leading-snug"
                          style={{ color: 'var(--l-ink)' }}
                        >
                          {stat.label}
                        </div>
                        <div
                          className="text-[12px] mt-0.5 leading-snug"
                          style={{ color: 'var(--l-ink-3)' }}
                        >
                          {stat.sub}
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </section>

          {/* Problem -> Calm Answer Band */}
          <section
            className="py-16 md:py-24 scroll-mt-20"
            aria-labelledby="problem-heading"
          >
            <div className="max-w-[1160px] mx-auto px-5 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <RevealBlock className="lg:col-span-5 lg:sticky lg:top-28">
                  <p
                    className="text-[13px] font-semibold mb-3"
                    style={{ color: 'var(--l-accent)' }}
                  >
                    Why we built this
                  </p>
                  <h2
                    id="problem-heading"
                    className="l-display text-[30px] md:text-[42px] font-bold leading-[1.08] mb-4"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    Where campus info used to live.
                  </h2>
                  <p
                    className="text-[16px] leading-relaxed max-w-[40ch]"
                    style={{ color: 'var(--l-ink-2)' }}
                  >
                    Important academic details shouldn&apos;t require digging through three group chats and two slow web portals before an 8:30 AM lecture.
                  </p>
                </RevealBlock>

                <div className="lg:col-span-7 flex flex-col">
                  <StaggerGroup
                    className="flex flex-col"
                    stagger={0.09}
                  >
                    {FRICTION_ITEMS.map((item, idx) => {
                      const Icon = item.Icon;
                      return (
                        <StaggerItem key={item.label}>
                          <div
                            className={`group py-5 px-2 sm:px-3 border-b ${
                              idx === 0 ? 'border-t' : ''
                            } grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start sm:items-center transition-colors duration-200 hover:bg-[var(--l-surface-subtle)]`}
                            style={{ borderColor: 'var(--l-divider)' }}
                          >
                            <div className="sm:col-span-5 flex items-center gap-3">
                              <span
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                                style={{
                                  backgroundColor: 'var(--l-surface-subtle)',
                                  color: 'var(--l-ink-3)',
                                }}
                              >
                                <Icon size={15} aria-hidden="true" />
                              </span>
                              <div className="flex flex-col leading-tight">
                                <span
                                  className="l-mono text-[11px] font-semibold"
                                  style={{ color: 'var(--l-ink-3)' }}
                                >
                                  0{idx + 1}
                                </span>
                                <span
                                  className="text-[14.5px] font-bold"
                                  style={{ color: 'var(--l-ink)' }}
                                >
                                  {item.label}
                                </span>
                              </div>
                            </div>
                            <p
                              className="sm:col-span-7 text-[14.5px] sm:text-[15px] leading-relaxed"
                              style={{ color: 'var(--l-ink-2)' }}
                            >
                              {item.detail}
                            </p>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGroup>

                  {/* Soft animated connector from friction rows into GBU One solution card */}
                  <div className="flex justify-center py-3" aria-hidden="true">
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center"
                    >
                      <span
                        className="w-[2px] h-5 rounded-full"
                        style={{
                          background: 'linear-gradient(180deg, var(--l-divider), #ff6a2b)',
                        }}
                      />
                      <ArrowDown size={14} style={{ color: 'var(--l-accent)' }} />
                    </motion.div>
                  </div>

                  {/* Luminous GBU One Answer Card */}
                  <RevealBlock delay={0.12}>
                    <div
                      className="l-surface l-stat-tile rounded-2xl p-6 md:p-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center"
                      style={{
                        ['--stat-accent' as string]: '#ff6a2b',
                        ['--stat-accent-border' as string]: 'var(--l-accent-border)',
                        borderColor: 'var(--l-accent-border)',
                      }}
                    >
                      <div className="sm:col-span-5 flex items-center gap-3">
                        <span
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            background: 'linear-gradient(135deg, #ff6f31 0%, #c2410c 100%)',
                            color: '#ffffff',
                            boxShadow: '0 10px 22px -8px rgba(194, 65, 12, 0.55)',
                          }}
                        >
                          <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span
                            className="l-display block text-[17px] font-bold leading-tight"
                            style={{ color: 'var(--l-accent)' }}
                          >
                            GBU One
                          </span>
                          <span
                            className="text-[12px] whitespace-nowrap"
                            style={{ color: 'var(--l-ink-3)' }}
                          >
                            One offline pocket desk
                          </span>
                        </div>
                      </div>
                      <p
                        className="sm:col-span-7 text-[15px] md:text-[15.5px] font-medium leading-relaxed"
                        style={{ color: 'var(--l-ink)' }}
                      >
                        Timetable, school circulars, exam date sheets, 841+ subjects of past papers, and device-only campus cards stay calm, searchable, and ready the moment you open your phone.
                      </p>
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Real-Screenshot Feature Showcase */}
          <ShowcaseSection isDark={isDark} />

          {/* Interactive Bento Toolkit (Offline Simulator, Dawn/Dusk, Room Shift, PYQ Math) */}
          <CampusBentoSection isDark={isDark} onToggleTheme={handleToggleTheme} />

          {/* Scroll-Linked Dawn-to-Dusk Campus Timeline */}
          <DayTimelineSection />

          {/* Interactive 8-School Theme & Avatar Picker */}
          <SchoolPickerSection isDark={isDark} onNotify={showToast} />

          {/* Privacy, Install Steps, SHA-256, FAQ, Closing CTA, Footer */}
          <InstallPrivacyFaq
            platform={platform}
            onReplaySplash={() => setShowSplash(true)}
            onNotify={showToast}
          />
        </main>

        {/* Accessible Toast Notification */}
        <AnimatePresence>
          {toast ? (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-50 px-4 py-2.5 rounded-xl border text-[13.5px] font-semibold flex items-center gap-2 whitespace-nowrap shadow-xl"
              style={{
                backgroundColor: isDark ? '#1e1916' : '#141210',
                borderColor: 'rgba(255, 224, 198, 0.2)',
                color: '#faf6f2',
              }}
            >
              <Check size={15} style={{ color: '#ff8a4c' }} aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
          </>
        )}
      </div>
    </MotionConfig>
  );
}

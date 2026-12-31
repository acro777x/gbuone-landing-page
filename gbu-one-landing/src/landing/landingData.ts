import { AVATAR_PACK, SCHOOL_META, type AvatarOption } from '../data/seedData';

export const APP_CONFIG = {
  version: '1.0.0',
  apkSize: '98.6 MB',
  apkUrl:
    'https://github.com/acro777x/gbuone-landing-page/releases/latest/download/gbu-one.apk',
  sha256: '5b3b804e1161115c482ac6a859df0dc94cba0c395805ad59c3520f1f1db7b58a',
  contactEmail: 'support@gbuone.space',
  makerName: 'Kavirox',
  makerUrl: 'https://kavirox.space',
  packageId: 'in.gbu.one',
  adminPackageId: 'in.gbu.one.admin',
  subjectCount: 841,
  schoolCount: 8,
  avatarCount: AVATAR_PACK.length,
  alarmLeadMinutes: 10,
  pointsPerApprovedPaper: 50,
  adminSeedPoints: 1000,
  updatedLabel: 'December 2026',
} as const;

export type ScreenKey = 'home' | 'timetable' | 'notices' | 'pyq' | 'cards';

export interface AppScreenMeta {
  key: ScreenKey;
  label: string;
  title: string;
  caption: string;
  lightSrc: string;
  darkSrc: string;
  highlightPoints: string[];
}

export const HERO_SCREENS: AppScreenMeta[] = [
  {
    key: 'home',
    label: 'Home',
    title: 'Your day, surfaced first',
    caption:
      'Priority notice deck, 2×2 Quick Hub, live class progress, room-shift alerts, and device-only campus cards in one calm scroll.',
    lightSrc: '/landing-shots/home-light.webp',
    darkSrc: '/landing-shots/home-dark.webp',
    highlightPoints: ['Stacked notice deck', 'Live class countdown', 'Dawn & Dusk horizon'],
  },
  {
    key: 'timetable',
    label: 'Timetable',
    title: 'Your week, even in the basement',
    caption:
      'Day, Week, and Compact views stored right on your phone. Room changes show in amber before you walk to the wrong building.',
    lightSrc: '/landing-shots/timetable-light.webp',
    darkSrc: '/landing-shots/timetable-dark.webp',
    highlightPoints: ['Works fully offline', 'Amber room-shift notes', '10 min class alarm'],
  },
  {
    key: 'notices',
    label: 'Notices',
    title: 'Circulars, without the scroll',
    caption:
      'Filter by school, search any phrase across official circulars, and cache attached PDFs once to read offline before exams.',
    lightSrc: '/landing-shots/notices-light.webp',
    darkSrc: '/landing-shots/notices-light.webp',
    highlightPoints: ['School & category filters', 'Urgent pinned notices', 'Offline PDF caching'],
  },
  {
    key: 'pyq',
    label: 'PYQ',
    title: '841+ subjects of past papers',
    caption:
      'Browse Mid Sem, End Sem, and Back Papers with instant previews. Upload missing papers without an account to earn 50 points once approved.',
    lightSrc: '/landing-shots/pyq-light.webp',
    darkSrc: '/landing-shots/pyq-dark.webp',
    highlightPoints: ['In-app PDF viewer', 'Guest paper uploads', 'Contributor podium'],
  },
  {
    key: 'cards',
    label: 'Cards',
    title: 'ID & Mess card, device only',
    caption:
      'Keep front and back photos of your university ID and mess card offline on your phone with a tactile 3D flip. Never uploaded anywhere.',
    lightSrc: '/landing-shots/cards-light.webp',
    darkSrc: '/landing-shots/cards-dark.webp',
    highlightPoints: ['Zero cloud upload', '3D swipe-to-flip', 'Quick Home access'],
  },
];

export type ShowcaseTabKey =
  | 'timetable'
  | 'notices'
  | 'pyq'
  | 'exams'
  | 'events'
  | 'cards';

export interface ShowcaseFeature {
  key: ShowcaseTabKey;
  tabLabel: string;
  headline: string;
  body: string;
  details: string[];
  lightSrc: string;
  darkSrc?: string;
}

export const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    key: 'timetable',
    tabLabel: 'Timetable',
    headline: 'Know the room before you leave the hostel.',
    body: 'Open GBU One inside a lab with zero bars and your complete Monday-to-Friday schedule loads immediately. Each slot lists faculty, room, and session type — and any shifted room appears with a clear amber note.',
    details: [
      'Day, Week, and Compact schedule layouts',
      'Optional class alarm 10 minutes before start',
      'Local SQLite cache updated in the background',
    ],
    lightSrc: '/landing-shots/timetable-light.webp',
    darkSrc: '/landing-shots/timetable-dark.webp',
  },
  {
    key: 'notices',
    tabLabel: 'Notices',
    headline: 'Circulars organized by school and urgency.',
    body: 'Skip forwarding chains across five WhatsApp groups. Filter circulars to your school, search by keyword, keep urgent fee and exam deadlines pinned, and read downloaded PDF attachments offline.',
    details: [
      'Instant keyword search across circulars',
      'Bookmark important notices for quick recall',
      'School-specific feeds across all 8 GBU schools',
    ],
    lightSrc: '/landing-shots/notices-light.webp',
  },
  {
    key: 'pyq',
    tabLabel: 'PYQ Library',
    headline: '841+ subjects, sorted by exam cycle.',
    body: 'Find Mid Sem, End Sem, and Back Papers by school, programme, semester, and year. Missing a scan? Upload it as a guest or signed-in student. The exam cell starts at 1,000 points — 21 approved papers (+50 pts each) puts you on top.',
    details: [
      'Built-in PDF reader with offline caching',
      'Admin review queue keeps library clean',
      'Gold, silver, and bronze contributor podium',
    ],
    lightSrc: '/landing-shots/pyq-light.webp',
    darkSrc: '/landing-shots/pyq-dark.webp',
  },
  {
    key: 'exams',
    tabLabel: 'Exam Hub',
    headline: 'Date sheets and countdowns in one view.',
    body: 'Switch between End Sem, Practicals, and Back Paper schedules alongside a live days-left countdown and a built-in Results Finder. Turn on the 48-hour admit card reminder so nothing catches you off guard.',
    details: [
      'Morning and afternoon shift clarity',
      'Direct Results Finder shortcut',
      '48-hour admit card collection reminder',
    ],
    lightSrc: '/landing-shots/exams-light.webp',
  },
  {
    key: 'events',
    tabLabel: 'Campus Life',
    headline: 'Fests, hackathons, and clubs in one feed.',
    body: 'Track Abhivyanjana, HackSprint, Shauryautsav, placement clinics, and department workshops with entry fees, venues, schedules, and registration notes right beside your academic timeline.',
    details: [
      'Filter by Cultural, Technical, Sports, Placement',
      'Free vs. paid entry noted upfront',
      'Venue & coordinator contact details inline',
    ],
    lightSrc: '/landing-shots/events-light.webp',
  },
  {
    key: 'cards',
    tabLabel: 'Campus Cards',
    headline: 'Student ID & Mess card — strictly on-device.',
    body: 'Store front and back photos of your ID card and mess card locally with swipe-to-flip preview for quick checks at the gate or dining hall. Photos stay strictly on your phone with zero cloud upload.',
    details: [
      'Stored solely in local device storage',
      'Zero server upload or cloud sync',
      'Instant launch straight from Home',
    ],
    lightSrc: '/landing-shots/cards-light.webp',
    darkSrc: '/landing-shots/cards-dark.webp',
  },
];

export type SchoolCode =
  | 'SOICT'
  | 'SOE'
  | 'SOBT'
  | 'SOM'
  | 'SOLJG'
  | 'SOHSS'
  | 'SOVSAS'
  | 'SOUS';

export interface SchoolTheme {
  code: SchoolCode;
  shortName: string;
  fullName: string;
  accent: string;
  deep: string;
  softTint: string;
  guestId: string;
  sampleProgramme: string;
}

export const SCHOOL_THEMES: SchoolTheme[] = [
  {
    code: 'SOICT',
    shortName: SCHOOL_META.SOICT.shortName,
    fullName: SCHOOL_META.SOICT.fullName,
    accent: '#0891B2',
    deep: '#164E63',
    softTint: 'rgba(6, 182, 212, 0.14)',
    guestId: 'GBU-7ZZI6R',
    sampleProgramme: 'B.Tech (CS) · Sem IV',
  },
  {
    code: 'SOE',
    shortName: SCHOOL_META.SOE.shortName,
    fullName: SCHOOL_META.SOE.fullName,
    accent: '#D97706',
    deep: '#78350F',
    softTint: 'rgba(245, 158, 11, 0.16)',
    guestId: 'GBU-4ME82K',
    sampleProgramme: 'B.Tech ECE · Sem III',
  },
  {
    code: 'SOBT',
    shortName: SCHOOL_META.SOBT.shortName,
    fullName: SCHOOL_META.SOBT.fullName,
    accent: '#059669',
    deep: '#064E3B',
    softTint: 'rgba(16, 185, 129, 0.15)',
    guestId: 'GBU-9BT41V',
    sampleProgramme: 'B.Tech Biotech · Sem IV',
  },
  {
    code: 'SOM',
    shortName: SCHOOL_META.SOM.shortName,
    fullName: SCHOOL_META.SOM.fullName,
    accent: '#2563EB',
    deep: '#1E3A8A',
    softTint: 'rgba(59, 130, 246, 0.15)',
    guestId: 'GBU-2MG59Q',
    sampleProgramme: 'MBA · Sem II',
  },
  {
    code: 'SOLJG',
    shortName: SCHOOL_META.SOLJG.shortName,
    fullName: SCHOOL_META.SOLJG.fullName,
    accent: '#7C3AED',
    deep: '#4C1D95',
    softTint: 'rgba(139, 92, 246, 0.15)',
    guestId: 'GBU-6LW18N',
    sampleProgramme: 'BA LL.B (Hons) · Sem VI',
  },
  {
    code: 'SOHSS',
    shortName: SCHOOL_META.SOHSS.shortName,
    fullName: SCHOOL_META.SOHSS.fullName,
    accent: '#DB2777',
    deep: '#831843',
    softTint: 'rgba(236, 72, 153, 0.14)',
    guestId: 'GBU-5HS37P',
    sampleProgramme: 'BA Psychology · Sem III',
  },
  {
    code: 'SOVSAS',
    shortName: SCHOOL_META.SOVSAS.shortName,
    fullName: SCHOOL_META.SOVSAS.fullName,
    accent: '#0284C7',
    deep: '#0C4A6E',
    softTint: 'rgba(14, 165, 233, 0.15)',
    guestId: 'GBU-8VS64D',
    sampleProgramme: 'B.Sc Physics · Sem IV',
  },
  {
    code: 'SOUS',
    shortName: SCHOOL_META.SOUS.shortName,
    fullName: SCHOOL_META.SOUS.fullName,
    accent: '#CA8A04',
    deep: '#713F12',
    softTint: 'rgba(234, 179, 8, 0.16)',
    guestId: 'GBU-3AR92T',
    sampleProgramme: 'B.Arch · Sem V',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is this the official GBU app?',
    answer:
      'GBU One is made by Kavirox for Gautam Buddha University students. It is not operated by university administration.',
  },
  {
    question: 'Does it cost anything?',
    answer:
      'No. GBU One is free with no subscriptions, ads, or locked student features.',
  },
  {
    question: 'Does it need internet?',
    answer:
      'Only to fetch updates. Your timetable, saved circulars, campus cards, and opened question papers remain available offline even in basement labs.',
  },
  {
    question: 'Is it safe to install?',
    answer:
      'The app never asks for, stores, or transmits your university password. Admin moderation tools live in a separate app (in.gbu.one.admin), and you can verify the APK checksum printed in the Install section.',
  },
  {
    question: 'Why isn’t it on the Play Store yet?',
    answer:
      'Direct APK releases let updates ship immediately during exam season without multi-week store review delays, while keeping the app free for students.',
  },
  {
    question: 'Is there an iPhone version?',
    answer:
      'GBU One is Android only right now (package in.gbu.one). Reach out at support@gbuone.space to hear when iPhone support is available.',
  },
  {
    question: 'I found a wrong room or notice. Who do I tell?',
    answer:
      'Send timetable corrections, updated circulars, or question paper scans to support@gbuone.space.',
  },
] as const;

export function getAvatarsBySchool(school: SchoolCode): AvatarOption[] {
  return AVATAR_PACK.filter((a) => a.school === school);
}

export function getSchoolTheme(code: SchoolCode): SchoolTheme {
  return SCHOOL_THEMES.find((s) => s.code === code) ?? SCHOOL_THEMES[0];
}

export function formatMinutesCountdown(minutesRemaining: number): string {
  const safe = Math.max(0, Math.round(minutesRemaining));
  if (safe === 0) return 'Starting now';
  if (safe < 60) return `Starts in ${safe} min`;
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  return mins > 0 ? `Starts in ${hrs}h ${mins}m` : `Starts in ${hrs}h`;
}

export interface Desktop3DCapabilityInput {
  viewportWidth: number;
  hasFinePointer: boolean;
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
}

/**
 * Explicitly blocks Three.js / WebGL mounting on phones and touch-first
 * devices so mobile users stay ultra-fast on campus Wi-Fi and mobile data.
 */
export function shouldEnableDesktop3D(input: Desktop3DCapabilityInput): boolean {
  if (input.viewportWidth < 900) return false;
  if (input.prefersReducedMotion) return false;
  if (!input.hasFinePointer) return false;
  if (input.isTouchDevice && input.viewportWidth < 1180) return false;
  return true;
}

export type VisitorPlatform = 'ios' | 'android' | 'desktop';

export function detectVisitorPlatform(userAgent: string): VisitorPlatform {
  const ua = userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function isSoftwareGlRenderer(rendererString: string): boolean {
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);
}

export function computePapersToOvertake(
  currentPoints: number,
  targetPoints: number = APP_CONFIG.adminSeedPoints,
  pointsPerPaper: number = APP_CONFIG.pointsPerApprovedPaper,
): number {
  if (pointsPerPaper <= 0) return 0;
  if (currentPoints > targetPoints) return 0;
  return Math.floor((targetPoints - currentPoints) / pointsPerPaper) + 1;
}

export function truncateChecksum(hash: string, edgeChars = 10): string {
  if (hash.length <= edgeChars * 2 + 3) return hash;
  return `${hash.slice(0, edgeChars)}…${hash.slice(-edgeChars)}`;
}

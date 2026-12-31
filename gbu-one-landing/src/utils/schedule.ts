import type { TimetableSlot } from '../types';

export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function getCurrentWeekDays(now = new Date()) {
  const todayDay = now.getDay();
  const mondayOffset = todayDay === 0 ? -6 : 1 - todayDay;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const id = date.getDay();
    return {
      id,
      label: DAY_LABELS[id],
      dateNum: date.getDate(),
      date,
      isToday: id === todayDay,
    };
  });
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function formatTime12(hhmm: string): string {
  const [hRaw, mRaw] = hhmm.split(':').map(Number);
  const h = (hRaw ?? 0) % 12 || 12;
  const m = String(mRaw ?? 0).padStart(2, '0');
  return `${String(h).padStart(2, '0')}:${m}`;
}

export function formatCountdown(minutes: number): string {
  if (minutes <= 0) return 'Now';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m left`;
  return `${h}h ${m}m left`;
}

export function getSlotStatus(
  slot: TimetableSlot,
  now = new Date(),
  nextSlotId?: string,
): 'LIVE NOW' | 'UP NEXT' | 'SCHEDULED' {
  const today = now.getDay();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const startMin = toMinutes(slot.start);
  const endMin = toMinutes(slot.end);

  if (slot.day === today && nowMin >= startMin && nowMin < endMin) {
    return 'LIVE NOW';
  }
  if (nextSlotId && slot.id === nextSlotId) {
    return 'UP NEXT';
  }
  return 'SCHEDULED';
}

export function findNextSlot(
  slots: TimetableSlot[],
  now = new Date(),
): { slot: TimetableSlot; minutesUntil: number; progressPercent: number } | null {
  if (slots.length === 0) return null;
  const today = now.getDay();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  // Check currently running slot today
  const live = slots.find(
    (s) => s.day === today && nowMin >= toMinutes(s.start) && nowMin < toMinutes(s.end),
  );
  if (live) {
    const start = toMinutes(live.start);
    const end = toMinutes(live.end);
    const progress = Math.min(100, Math.max(0, ((nowMin - start) / Math.max(1, end - start)) * 100));
    return { slot: live, minutesUntil: Math.max(0, end - nowMin), progressPercent: progress };
  }

  // Next upcoming slot today
  const laterToday = slots
    .filter((s) => s.day === today && toMinutes(s.start) > nowMin)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))[0];
  if (laterToday) {
    return {
      slot: laterToday,
      minutesUntil: toMinutes(laterToday.start) - nowMin,
      progressPercent: 0,
    };
  }

  // Otherwise first slot on the next available day
  for (let offset = 1; offset <= 7; offset++) {
    const targetDay = (today + offset) % 7;
    const first = slots
      .filter((s) => s.day === targetDay)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))[0];
    if (first) {
      const mins = offset * 1440 - nowMin + toMinutes(first.start);
      return { slot: first, minutesUntil: mins, progressPercent: 0 };
    }
  }
  return null;
}

export function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function formatFullDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function deadlineCountdown(deadlineStr: string): { label: string; tone: 'danger' | 'warning' | 'success' } {
  const days = daysUntil(deadlineStr);
  if (days < 0) return { label: 'Overdue', tone: 'danger' };
  if (days === 0) return { label: 'Due today', tone: 'warning' };
  if (days === 1) return { label: 'Due tomorrow', tone: 'warning' };
  if (days <= 7) return { label: `${days} days left`, tone: 'warning' };
  return { label: `${days} days left`, tone: 'success' };
}

const FACULTY_COLORS = ['#C2410C', '#0F6B46', '#5B21B6', '#0E7490', '#8A5200', '#A21C5C'];

export function getFacultyColor(name: string): string {
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return FACULTY_COLORS[sum % FACULTY_COLORS.length];
}

export function getFacultyInitials(name: string): string {
  const clean = name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s*/i, '').trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase() || 'FA';
}

export function formatCategoryLabel(category: string): string {
  if (category === 'datesheet') return 'Date sheet';
  if (!category) return '';
  return category.charAt(0).toUpperCase() + category.slice(1);
}

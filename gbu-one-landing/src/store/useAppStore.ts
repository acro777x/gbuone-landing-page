import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ClassReminder,
  ClassSelection,
  PYQItem,
  StudentReport,
  ThemeMode,
  UserProfile,
} from '../types';
import { SEED_PYQS } from '../data/seedData';

interface NotificationPrefs {
  notices: boolean;
  timetable: boolean;
  exams: boolean;
  deadlines: boolean;
  results: boolean;
  quietHours: boolean;
}

interface AppState {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;

  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;

  isGuest: boolean;
  user: UserProfile | null;
  signInDemo: (name: string, rollNo: string, email: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  logout: () => void;
  updateAvatar: (avatarId: string) => void;

  classSelection: ClassSelection;
  setClassSelection: (selection: ClassSelection) => void;

  reminders: ClassReminder[];
  addReminder: (reminder: ClassReminder) => void;
  removeReminder: (slotId: string) => void;
  clearAllReminders: () => void;

  savedNoticeIds: string[];
  toggleSaveNotice: (id: string) => void;
  noticesLastSeenAt: string | null;
  markNoticesSeen: () => void;

  papers: PYQItem[];
  uploadPaper: (paper: Omit<PYQItem, 'id' | 'downloads' | 'status' | 'hasFile'>) => void;
  incrementDownload: (id: string) => void;


  reports: StudentReport[];
  addReport: (category: string, reason: string) => void;

  notifyPrefs: NotificationPrefs;
  setNotifyPref: (key: keyof NotificationPrefs, value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      themeMode: 'light',
      setThemeMode: (themeMode) => set({ themeMode }),

      hasCompletedOnboarding: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false }),

      isGuest: true,
      user: {
        id: 'guest',
        name: 'Guest',
        rollNo: '',
        email: '',
        uniqueStudentId: '',
        avatarId: 'cyber-guardian',
      },
      signInDemo: (name, rollNo, email) =>
        set((state) => ({
          isGuest: false,
          user: {
            id: `u-${Date.now()}`,
            name: name.trim() || 'GBU Student',
            rollNo: rollNo.trim().toUpperCase() || '24/BCS/042',
            email: email.trim(),
            uniqueStudentId: `GBU-${Math.floor(100000 + Math.random() * 900000)}`,
            avatarId: state.user?.avatarId || 'tech-scholar',
          },
        })),
      updateProfile: (patch) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...patch } : null,
        })),
      logout: () =>
        set({
          isGuest: true,
          user: {
            id: 'guest',
            name: 'Guest',
            rollNo: '',
            email: '',
            uniqueStudentId: '',
            avatarId: 'cyber-guardian',
          },
        }),
      updateAvatar: (avatarId) =>
        set((state) => ({
          user: state.user ? { ...state.user, avatarId } : null,
        })),

      classSelection: {
        school: 'SOICT',
        programme: 'B.Tech CSE',
        programmeCode: 'BCS',
        semester: 'II',
        section: 'BCS-II B',
      },
      setClassSelection: (classSelection) => set({ classSelection }),

      reminders: [],
      addReminder: (reminder) =>
        set((state) => ({
          reminders: [
            ...state.reminders.filter((r) => r.slotId !== reminder.slotId),
            reminder,
          ],
        })),
      removeReminder: (slotId) =>
        set((state) => ({
          reminders: state.reminders.filter((r) => r.slotId !== slotId),
        })),
      clearAllReminders: () => set({ reminders: [] }),

      savedNoticeIds: [],
      toggleSaveNotice: (id) =>
        set((state) => ({
          savedNoticeIds: state.savedNoticeIds.includes(id)
            ? state.savedNoticeIds.filter((n) => n !== id)
            : [...state.savedNoticeIds, id],
        })),
      noticesLastSeenAt: null,
      markNoticesSeen: () => set({ noticesLastSeenAt: new Date().toISOString() }),

      papers: SEED_PYQS,
      uploadPaper: (paper) =>
        set((state) => ({
          papers: [
            {
              ...paper,
              id: `pyq-${Date.now()}`,
              downloads: 0,
              hasFile: true,
              status: 'pending',
              uploadedBy: state.isGuest ? 'Guest Scholar' : state.user?.name || 'Student',
            },
            ...state.papers,
          ],
        })),
      incrementDownload: (id) =>
        set((state) => ({
          papers: state.papers.map((p) =>
            p.id === id ? { ...p, downloads: p.downloads + 1 } : p,
          ),
        })),


      reports: [],
      addReport: (category, reason) =>
        set((state) => ({
          reports: [
            {
              id: `rep-${Date.now()}`,
              category,
              reason,
              status: 'pending',
              createdAt: new Date().toISOString(),
            },
            ...state.reports,
          ],
        })),

      notifyPrefs: {
        notices: true,
        timetable: true,
        exams: true,
        deadlines: true,
        results: true,
        quietHours: true,
      },
      setNotifyPref: (key, value) =>
        set((state) => ({
          notifyPrefs: { ...state.notifyPrefs, [key]: value },
        })),
    }),
    {
      name: 'gbu-one-web-state-v1',
    },
  ),
);


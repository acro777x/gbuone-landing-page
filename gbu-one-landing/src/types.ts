export type TabKey = 'home' | 'timetable' | 'notices' | 'pyq' | 'profile';

export type SubView =
  | null
  | 'exams'
  | 'calendar'
  | 'events'
  | 'alarms'
  | 'class-setup'
  | 'leaderboard'
  | 'about'
  | 'pyq-upload'
  | 'pyq-preview'
  | 'auth'
  | 'campus-cards';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface ClassSelection {
  school: string;
  programme: string;
  programmeCode: string;
  semester: string;
  section: string;
}

export interface UserProfile {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  uniqueStudentId: string;
  avatarId: string;
}

export interface TimetableSlot {
  id: string;
  day: number; // 0 = Sun, 1 = Mon, ... 6 = Sat
  period: number;
  start: string; // HH:MM (24h)
  end: string; // HH:MM (24h)
  subject: string;
  subjectCode: string;
  faculty: string;
  room: string;
  type: 'Lecture' | 'Lab' | 'Tutorial';
  isChanged?: boolean;
  changeNote?: string;
}

export type NoticeCategory =
  | 'datesheet'
  | 'fees'
  | 'scholarship'
  | 'hostel'
  | 'exam'
  | 'result'
  | 'event'
  | 'placement'
  | 'other';

export interface NoticeItem {
  id: string;
  title: string;
  category: NoticeCategory;
  source: string;
  postedAt: string;
  deadlineAt?: string;
  importance: 1 | 2 | 3;
  threadUpdateCount?: number;
  schools: string[];
  summary: string;
  extractedText?: string;
  fileUrl?: string;
}

export type ExamType = 'Mid Sem' | 'End Sem' | 'Back Paper';

export interface PYQItem {
  id: string;
  subjectCode: string;
  subjectName: string;
  school: string;
  programme: string;
  semester: string;
  year: number;
  examType: ExamType;
  downloads: number;
  hasFile: boolean;
  status: 'approved' | 'pending';
  uploadedBy?: string;
  localFileUrl?: string;
  localFileName?: string;
  localFileType?: 'pdf' | 'image';
}

export interface ClassReminder {
  slotId: string;
  subject: string;
  subjectCode: string;
  day: number;
  start: string;
  room: string;
  leadMinutes: number;
  createdAt: string;
}


export interface ExamSlot {
  id: string;
  subjectCode: string;
  subjectName: string;
  paperId?: string;
  examDate: string; // YYYY-MM-DD
  time: string;
  shift?: 'Morning' | 'Afternoon';
  room: string;
  phase: 'end' | 'practicals' | 'back' | 'mid';
  isSample?: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  dateFrom: string;
  dateTo?: string;
  category: 'holiday' | 'exam' | 'academic' | 'vacation';
  description: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Cultural' | 'Technical' | 'Sports' | 'Workshop' | 'Placement';
  date: string;
  endDate?: string;
  time: string;
  venue: string;
  organiser: string;
  description: string;
  isFree?: boolean;
  entryFee?: string;
  registrationRequired?: boolean;
  registrationNote?: string;
  highlights?: string[];
  contactInfo?: string;
  isSample?: boolean;
}


export interface StudentReport {
  id: string;
  category: string;
  reason: string;
  status: 'pending' | 'resolved';
  createdAt: string;
  adminResponse?: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  school: string;
  avatarId: string;
  papersApproved: number;
  points: number;
}

import type {
  CampusEvent,
  CalendarEvent,
  ExamSlot,
  LeaderboardEntry,
  NoticeItem,
  PYQItem,
  TimetableSlot,
} from '../types';

export const SCHOOLS = [
  'SOICT',
  'SOE',
  'SOBT',
  'SOM',
  'SOLJG',
  'SOHSS',
  'SOVSAS',
  'SOUS',
] as const;

export const SCHOOL_META: Record<string, { fullName: string; shortName: string }> = {
  SOICT: {
    fullName: 'School of Information & Communication Technology',
    shortName: 'Info & Comm. Tech',
  },
  SOE: {
    fullName: 'School of Engineering',
    shortName: 'Engineering',
  },
  SOBT: {
    fullName: 'School of Biotechnology',
    shortName: 'Biotechnology',
  },
  SOM: {
    fullName: 'School of Management',
    shortName: 'Management',
  },
  SOLJG: {
    fullName: 'School of Law, Justice & Governance',
    shortName: 'Law & Governance',
  },
  SOHSS: {
    fullName: 'School of Humanities & Social Sciences',
    shortName: 'Humanities & Social',
  },
  SOVSAS: {
    fullName: 'School of Vocational Studies & Applied Sciences',
    shortName: 'Vocational & Applied',
  },
  SOUS: {
    fullName: 'School of Urban & Regional Planning',
    shortName: 'Planning & Arch.',
  },
};

export interface ProgrammeOption {
  code: string;
  label: string;
  years?: string[];
  sectionsPerYear?: string[];
}

export const YEAR_META: Record<string, { label: string; ordinal: string; semesters: string }> = {
  I: { label: 'Year I', ordinal: '1st Year', semesters: 'Sem I & II' },
  II: { label: 'Year II', ordinal: '2nd Year', semesters: 'Sem III & IV' },
  III: { label: 'Year III', ordinal: '3rd Year', semesters: 'Sem V & VI' },
  IV: { label: 'Year IV', ordinal: '4th Year', semesters: 'Sem VII & VIII' },
  V: { label: 'Year V', ordinal: '5th Year', semesters: 'Sem IX & X' },
};

export const PROGRAMMES_BY_SCHOOL: Record<string, ProgrammeOption[]> = {
  SOICT: [
    { code: 'BCA', label: 'B.C.A.', years: ['I', 'II', 'III'], sectionsPerYear: ['A', 'B'] },
    { code: 'BCS', label: 'B.Tech (CS)', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B', 'C'] },
    { code: 'BEC', label: 'B.Tech (EC)', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'BIT', label: 'B.Tech (IT)', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'ECE-AI', label: 'B.Tech ECE AI&ML', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: [''] },
    { code: 'AI', label: 'B.Tech. (Artificial Intelligence)', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'CSE-CS', label: 'B.Tech. CSE Cyber Security', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: [''] },
    { code: 'CSE-DS', label: 'B.Tech. CSE Data Science', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'CSE-ML', label: 'B.Tech. CSE Machine Learning', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'EC-VLSI', label: 'B.Tech. EC VLSI', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: [''] },
    { code: 'INT-CS', label: 'B.Tech.-M.Tech. (CS)', years: ['I', 'II', 'III', 'IV', 'V'], sectionsPerYear: [''] },
    { code: 'MTECH-AIR', label: 'M.Tech. (AIR)', years: ['I', 'II'], sectionsPerYear: [''] },
    { code: 'MTECH-DS', label: 'M.Tech. (DS)', years: ['I', 'II'], sectionsPerYear: [''] },
    { code: 'MCA-AI', label: 'MCA (AI)', years: ['I', 'II'], sectionsPerYear: [''] },
    { code: 'MCA-DS', label: 'MCA (DS)', years: ['I', 'II'], sectionsPerYear: [''] },
    { code: 'PHD-CSE', label: 'Ph.D. Computer Science and Engineering', years: ['I', 'II'], sectionsPerYear: [''] },
  ],
  SOE: [
    { code: 'ECE', label: 'B.Tech ECE', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'ME', label: 'B.Tech Mechanical', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'CE', label: 'B.Tech Civil', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'EE', label: 'B.Tech Electrical', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: [''] },
  ],
  SOBT: [
    { code: 'BT', label: 'B.Tech Biotechnology', years: ['I', 'II', 'III', 'IV'], sectionsPerYear: ['A', 'B'] },
    { code: 'MBT', label: 'M.Sc Biotechnology', years: ['I', 'II'], sectionsPerYear: [''] },
  ],
  SOM: [
    { code: 'BBA', label: 'BBA', years: ['I', 'II', 'III'], sectionsPerYear: ['A', 'B'] },
    { code: 'MBA', label: 'MBA', years: ['I', 'II'], sectionsPerYear: ['A', 'B'] },
    { code: 'BCOM', label: 'B.Com (Hons)', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
  ],
  SOLJG: [
    { code: 'BALLB', label: 'BA LL.B (Hons)', years: ['I', 'II', 'III', 'IV', 'V'], sectionsPerYear: ['A', 'B'] },
    { code: 'LLM', label: 'LL.M', years: ['I', 'II'], sectionsPerYear: [''] },
  ],
  SOHSS: [
    { code: 'BAPSY', label: 'BA (Hons) Psychology', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
    { code: 'BAECO', label: 'BA (Hons) Economics', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
    { code: 'BAENG', label: 'BA (Hons) English', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
  ],
  SOVSAS: [
    { code: 'BSC', label: 'B.Sc (Hons) Physics', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
    { code: 'BSCHEM', label: 'B.Sc (Hons) Chemistry', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
    { code: 'BSMATH', label: 'B.Sc (Hons) Mathematics', years: ['I', 'II', 'III'], sectionsPerYear: [''] },
  ],
  SOUS: [
    { code: 'BARCH', label: 'B.Arch', years: ['I', 'II', 'III', 'IV', 'V'], sectionsPerYear: [''] },
    { code: 'MPLAN', label: 'M.Plan', years: ['I', 'II'], sectionsPerYear: [''] },
  ],
};

export type AvatarSchool =
  | 'SOICT'
  | 'SOE'
  | 'SOBT'
  | 'SOM'
  | 'SOLJG'
  | 'SOHSS'
  | 'SOVSAS'
  | 'SOUS'
  | 'Campus';

export type AvatarGender = 'male' | 'female';

export interface AvatarOption {
  id: string;
  label: string;
  src: string;
  school: AvatarSchool;
  gender: AvatarGender;
}

export const AVATAR_PACK: AvatarOption[] = [
  // SOICT (3 Male, 3 Female — equalized pairs incl. Cyber Guardian & Tech Scholar)
  { id: 'tech-scholar', label: 'Tech Scholar', src: '/avatars/avatar-tech-scholar.webp', school: 'SOICT', gender: 'male' },
  { id: 'tech-scholar-f', label: 'Tech Scholar', src: '/avatars/avatar-tech-scholar-f.webp', school: 'SOICT', gender: 'female' },
  { id: 'cyber-guardian', label: 'Cyber Guardian', src: '/avatars/avatar-cyber-guardian.webp', school: 'SOICT', gender: 'female' },
  { id: 'cyber-guardian-m', label: 'Cyber Guardian', src: '/avatars/avatar-cyber-guardian-m.webp', school: 'SOICT', gender: 'male' },
  { id: 'data-wizard', label: 'Data Wizard', src: '/avatars/avatar-data-wizard.webp', school: 'SOICT', gender: 'male' },
  { id: 'ai-researcher', label: 'AI Researcher', src: '/avatars/avatar-ai-researcher.webp', school: 'SOICT', gender: 'female' },

  // SOE (2 Male, 2 Female)
  { id: 'engineer', label: 'Mech Engineer', src: '/avatars/avatar-engineer.webp', school: 'SOE', gender: 'male' },
  { id: 'engineer-f', label: 'Robotics Lead', src: '/avatars/avatar-engineer-f.webp', school: 'SOE', gender: 'female' },
  { id: 'soe-ece-m', label: 'ECE Innovator', src: '/avatars/avatar-soe-ece-m.webp', school: 'SOE', gender: 'male' },
  { id: 'soe-ece-f', label: 'EE Spark', src: '/avatars/avatar-soe-ece-f.webp', school: 'SOE', gender: 'female' },

  // SOBT (2 Male, 2 Female)
  { id: 'bio-innovator', label: 'Bio Innovator', src: '/avatars/avatar-bio-innovator.webp', school: 'SOBT', gender: 'female' },
  { id: 'bio-innovator-m', label: 'Bio Researcher', src: '/avatars/avatar-bio-innovator-m.webp', school: 'SOBT', gender: 'male' },
  { id: 'lab-scientist', label: 'Lab Scientist', src: '/avatars/avatar-lab-scientist.webp', school: 'SOBT', gender: 'male' },
  { id: 'lab-scientist-f', label: 'Microbiologist', src: '/avatars/avatar-lab-scientist-f.webp', school: 'SOBT', gender: 'female' },

  // SOM (2 Male, 2 Female)
  { id: 'business-leader', label: 'Business Lead', src: '/avatars/avatar-business-leader.webp', school: 'SOM', gender: 'male' },
  { id: 'business-leader-f', label: 'Strategy Lead', src: '/avatars/avatar-business-leader-f.webp', school: 'SOM', gender: 'female' },
  { id: 'fin-analyst', label: 'Fin Analyst', src: '/avatars/avatar-fin-analyst.webp', school: 'SOM', gender: 'female' },
  { id: 'fin-analyst-m', label: 'Market Analyst', src: '/avatars/avatar-fin-analyst-m.webp', school: 'SOM', gender: 'male' },

  // SOLJG (2 Male, 2 Female)
  { id: 'legal-eagle', label: 'Legal Eagle', src: '/avatars/avatar-legal-eagle.webp', school: 'SOLJG', gender: 'female' },
  { id: 'legal-eagle-m', label: 'Moot Advocate', src: '/avatars/avatar-legal-eagle-m.webp', school: 'SOLJG', gender: 'male' },
  { id: 'justice-advocate', label: 'Policy Scholar', src: '/avatars/avatar-justice-advocate.webp', school: 'SOLJG', gender: 'male' },
  { id: 'justice-advocate-f', label: 'Law Fellow', src: '/avatars/avatar-justice-advocate-f.webp', school: 'SOLJG', gender: 'female' },

  // SOHSS (2 Male, 2 Female)
  { id: 'creative-artist', label: 'Creative Artist', src: '/avatars/avatar-creative-artist.webp', school: 'SOHSS', gender: 'female' },
  { id: 'creative-artist-m', label: 'Studio Artist', src: '/avatars/avatar-creative-artist-m.webp', school: 'SOHSS', gender: 'male' },
  { id: 'campus-scribe', label: 'Campus Scribe', src: '/avatars/avatar-campus-scribe.webp', school: 'SOHSS', gender: 'female' },
  { id: 'campus-scribe-m', label: 'Editor & Writer', src: '/avatars/avatar-campus-scribe-m.webp', school: 'SOHSS', gender: 'male' },

  // SOVSAS (2 Male, 2 Female)
  { id: 'quantum-physicist', label: 'Physicist', src: '/avatars/avatar-quantum-physicist.webp', school: 'SOVSAS', gender: 'male' },
  { id: 'quantum-physicist-f', label: 'Astrophysicist', src: '/avatars/avatar-quantum-physicist-f.webp', school: 'SOVSAS', gender: 'female' },
  { id: 'bookworm', label: 'Applied Scholar', src: '/avatars/avatar-bookworm.webp', school: 'SOVSAS', gender: 'male' },
  { id: 'bookworm-f', label: 'Math Fellow', src: '/avatars/avatar-bookworm-f.webp', school: 'SOVSAS', gender: 'female' },

  // SOUS (2 Male, 2 Female)
  { id: 'civil-architect', label: 'Architect', src: '/avatars/avatar-civil-architect.webp', school: 'SOUS', gender: 'male' },
  { id: 'civil-architect-f', label: 'Lead Architect', src: '/avatars/avatar-civil-architect-f.webp', school: 'SOUS', gender: 'female' },
  { id: 'urban-planner-m', label: 'Urban Planner', src: '/avatars/avatar-urban-planner-m.webp', school: 'SOUS', gender: 'male' },
  { id: 'urban-planner-f', label: 'Spatial Planner', src: '/avatars/avatar-urban-planner-f.webp', school: 'SOUS', gender: 'female' },

  // Campus & Sports (2 Male, 2 Female)
  { id: 'campus-ambassador', label: 'Ambassador', src: '/avatars/avatar-campus-ambassador.webp', school: 'Campus', gender: 'female' },
  { id: 'campus-ambassador-m', label: 'Council Lead', src: '/avatars/avatar-campus-ambassador-m.webp', school: 'Campus', gender: 'male' },
  { id: 'speed-runner', label: 'Athlete', src: '/avatars/avatar-speed-runner.webp', school: 'Campus', gender: 'male' },
  { id: 'speed-runner-f', label: 'Track Runner', src: '/avatars/avatar-speed-runner-f.webp', school: 'Campus', gender: 'female' },
];

export function getAvatarSrc(avatarId?: string): string {
  const found = AVATAR_PACK.find((a) => a.id === avatarId);
  return found ? found.src : AVATAR_PACK[0].src;
}

export const TIMETABLE_BY_SCHOOL: Record<string, TimetableSlot[]> = {
  SOICT: [
    // Monday (1)
    { id: 'mon-6', day: 1, period: 6, start: '13:30', end: '14:30', subject: 'Computer Organization and Architecture', subjectCode: 'CSE207', faculty: 'Manisha Singh', room: 'LL104', type: 'Lecture' },
    { id: 'mon-7', day: 1, period: 7, start: '14:30', end: '15:30', subject: 'Personal Financial Planning', subjectCode: 'BCO112', faculty: 'Yoginder Kumar', room: 'LL101', type: 'Lecture' },
    { id: 'mon-8', day: 1, period: 8, start: '15:30', end: '16:30', subject: 'Database Management System', subjectCode: 'CSE205', faculty: 'Shiraz Khurana', room: 'ICT-Conf Hall', type: 'Lecture', isChanged: true, changeNote: 'Room shifted from LL102 to ICT-Conf Hall for today.' },
    { id: 'mon-9', day: 1, period: 9, start: '16:30', end: '17:30', subject: 'Data Structures & Algorithms', subjectCode: 'CSE203', faculty: 'Akanksha Singh Rajput', room: 'LL101', type: 'Tutorial' },
    // Tuesday (2)
    { id: 'tue-2', day: 2, period: 2, start: '09:30', end: '10:30', subject: 'Database Management System', subjectCode: 'CSE205', faculty: 'Shiraz Khurana', room: 'LL102', type: 'Lecture' },
    { id: 'tue-3', day: 2, period: 3, start: '10:30', end: '12:30', subject: 'DBMS Lab', subjectCode: 'CSE205P', faculty: 'Shiraz Khurana', room: 'ICT Lab-4', type: 'Lab' },
    { id: 'tue-6', day: 2, period: 6, start: '13:30', end: '14:30', subject: 'Discrete Structures', subjectCode: 'MAT201', faculty: 'Dr. Rakesh Kumar', room: 'LL105', type: 'Lecture' },
    { id: 'tue-7', day: 2, period: 7, start: '14:30', end: '15:30', subject: 'Computer Organization and Architecture', subjectCode: 'CSE207', faculty: 'Manisha Singh', room: 'LL104', type: 'Lecture' },
    // Wednesday (3)
    { id: 'wed-2', day: 3, period: 2, start: '09:30', end: '10:30', subject: 'Data Structures & Algorithms', subjectCode: 'CSE203', faculty: 'Akanksha Singh Rajput', room: 'LL101', type: 'Lecture' },
    { id: 'wed-3', day: 3, period: 3, start: '10:30', end: '11:30', subject: 'Discrete Structures', subjectCode: 'MAT201', faculty: 'Dr. Rakesh Kumar', room: 'LL105', type: 'Lecture' },
    { id: 'wed-4', day: 3, period: 4, start: '11:30', end: '13:30', subject: 'DSA Programming Lab', subjectCode: 'CSE203P', faculty: 'Akanksha Singh Rajput', room: 'ICT Lab-2', type: 'Lab' },
    { id: 'wed-7', day: 3, period: 7, start: '14:30', end: '15:30', subject: 'Personal Financial Planning', subjectCode: 'BCO112', faculty: 'Yoginder Kumar', room: 'LL101', type: 'Lecture' },
    // Thursday (4)
    { id: 'thu-2', day: 4, period: 2, start: '09:30', end: '10:30', subject: 'Computer Organization and Architecture', subjectCode: 'CSE207', faculty: 'Manisha Singh', room: 'LL104', type: 'Lecture' },
    { id: 'thu-3', day: 4, period: 3, start: '10:30', end: '11:30', subject: 'Database Management System', subjectCode: 'CSE205', faculty: 'Shiraz Khurana', room: 'LL102', type: 'Lecture' },
    { id: 'thu-6', day: 4, period: 6, start: '13:30', end: '14:30', subject: 'Operating Systems Fundamentals', subjectCode: 'CSE209', faculty: 'Dr. Pradeep Tomar', room: 'LL103', type: 'Lecture' },
    { id: 'thu-7', day: 4, period: 7, start: '14:30', end: '16:30', subject: 'COA Hardware Lab', subjectCode: 'CSE207P', faculty: 'Manisha Singh', room: 'ICT Lab-1', type: 'Lab' },
    // Friday (5)
    { id: 'fri-2', day: 5, period: 2, start: '09:30', end: '10:30', subject: 'Data Structures & Algorithms', subjectCode: 'CSE203', faculty: 'Akanksha Singh Rajput', room: 'LL101', type: 'Lecture' },
    { id: 'fri-3', day: 5, period: 3, start: '10:30', end: '11:30', subject: 'Operating Systems Fundamentals', subjectCode: 'CSE209', faculty: 'Dr. Pradeep Tomar', room: 'LL103', type: 'Lecture' },
    { id: 'fri-6', day: 5, period: 6, start: '13:30', end: '14:30', subject: 'Discrete Structures', subjectCode: 'MAT201', faculty: 'Dr. Rakesh Kumar', room: 'LL105', type: 'Tutorial' },
  ],
  DEFAULT: [
    { id: 'gen-mon-2', day: 1, period: 2, start: '09:30', end: '10:30', subject: 'Core Departmental Lecture', subjectCode: 'CORE201', faculty: 'Department Faculty', room: 'Block-B 204', type: 'Lecture' },
    { id: 'gen-mon-3', day: 1, period: 3, start: '10:30', end: '11:30', subject: 'Applied Mathematics', subjectCode: 'MAT204', faculty: 'Dr. A. K. Verma', room: 'Block-B 201', type: 'Lecture' },
    { id: 'gen-tue-2', day: 2, period: 2, start: '09:30', end: '11:30', subject: 'Laboratory Practical', subjectCode: 'LAB201', faculty: 'Lab Instructor', room: 'Main Lab-3', type: 'Lab' },
    { id: 'gen-wed-2', day: 3, period: 2, start: '09:30', end: '10:30', subject: 'Professional Communication', subjectCode: 'HUM108', faculty: 'Dr. Neha Sharma', room: 'Lecture Hall-2', type: 'Lecture' },
    { id: 'gen-thu-3', day: 4, period: 3, start: '10:30', end: '11:30', subject: 'Core Departmental Lecture', subjectCode: 'CORE201', faculty: 'Department Faculty', room: 'Block-B 204', type: 'Tutorial' },
    { id: 'gen-fri-2', day: 5, period: 2, start: '09:30', end: '10:30', subject: 'Research Seminar', subjectCode: 'SEM202', faculty: 'Faculty Coordinator', room: 'Seminar Hall', type: 'Lecture' },
  ],
};

export const SEED_NOTICES: NoticeItem[] = [
  {
    id: 'n-1',
    title: 'Date Sheet back paper December 2026',
    category: 'datesheet',
    source: 'EXAMS',
    postedAt: '2026-11-18',
    deadlineAt: '2027-01-12',
    importance: 3,
    schools: ['SOICT', 'SOE', 'SOBT', 'SOM', 'SOLJG'],
    summary: 'Published date sheet for odd-semester back paper examinations across undergraduate and postgraduate programmes. Verify seating room details on the examination portal.',
    extractedText:
      'GAUTAM BUDDHA UNIVERSITY — Office of the Controller of Examinations. Notice: The final date sheet for Back Paper Examinations (December 2026 / January 2027 session) has been released for SOICT, SOE, SOBT, SOM, and SOLJG. Students must carry their university ID card and downloaded admit card to the examination hall 20 minutes before reporting time.',
  },
  {
    id: 'n-2',
    title: 'Notice: Back Paper Examination Registration for Session 2026-27',
    category: 'exam',
    source: 'HOSTEL',
    postedAt: '2026-11-15',
    deadlineAt: '2027-01-08',
    importance: 3,
    threadUpdateCount: 2,
    schools: ['SOICT', 'SOE', 'SOM'],
    summary: 'Students eligible for back paper registration must submit the verified examination form and fee receipt through the department office before the final deadline.',
    extractedText:
      'All concerned students appearing for repeat or back papers in Session 2026-27 are informed that the portal registration window has been extended. Late fee waivers are not applicable after the closing date.',
  },
  {
    id: 'n-3',
    title: 'Scholarship Renewal & Fresh Application on NSP Portal',
    category: 'scholarship',
    source: 'HOSTEL',
    postedAt: '2026-11-12',
    deadlineAt: '2027-01-20',
    importance: 2,
    threadUpdateCount: 2,
    schools: ['SOICT', 'SOE', 'SOBT', 'SOM', 'SOLJG', 'SOHSS', 'SOVSAS', 'SOUS'],
    summary: 'National Scholarship Portal (NSP) verification guidelines for fresh and renewal applications. Submit printed copies with bonafide certificate to the Scholarship Cell.',
    extractedText:
      'Attach your previous semester marksheet, valid income certificate, and fee receipt. Physical verification happens Monday–Friday between 10:00 AM and 4:00 PM at the Administrative Block.',
  },
  {
    id: 'n-4',
    title: 'Even Semester Fee Submission Schedule (Session 2026-27)',
    category: 'fees',
    source: 'GBU',
    postedAt: '2026-11-10',
    deadlineAt: '2027-01-25',
    importance: 3,
    schools: ['SOICT', 'SOE', 'SOBT', 'SOM', 'SOLJG', 'SOHSS', 'SOVSAS', 'SOUS'],
    summary: 'Tuition and hostel mess fee schedule for the upcoming even semester. Online payment receipts should be retained for registration clearance.',
    extractedText:
      'Students are advised to complete tuition and hostel fee payments strictly via the official university payment gateway. Do not share bank OTPs or portal passwords with any third party.',
  },
  {
    id: 'n-5',
    title: 'Hostel Allotment & Room Change Guidelines — Spring Term',
    category: 'hostel',
    source: 'HOSTEL',
    postedAt: '2026-11-08',
    importance: 2,
    schools: ['SOICT', 'SOE', 'SOBT', 'SOM'],
    summary: 'Revised hostel room change and maintenance request procedure through the Chief Warden office. Check block-wise allotment lists on the hostel noticeboard.',
  },
  {
    id: 'n-6',
    title: 'Campus Placement Drive: Software & Cloud Analyst Roles',
    category: 'placement',
    source: 'CRC',
    postedAt: '2026-11-05',
    deadlineAt: '2027-01-14',
    importance: 2,
    schools: ['SOICT', 'SOE'],
    summary: 'Pre-placement talk and aptitude screening scheduled in the Main Auditorium. Final-year and pre-final-year B.Tech / MCA students with 7.0+ CGPA eligible.',
  },
  {
    id: 'n-7',
    title: 'Odd Semester Practical Examination Result Notification (Batch 2024)',
    category: 'result',
    source: 'EXAMS',
    postedAt: '2026-11-02',
    importance: 2,
    schools: ['SOICT', 'SOBT'],
    summary: 'Internal practical evaluation marks verified and published on the examination portal. Report any discrepancy to the respective HoD within 7 working days.',
  },
  {
    id: 'n-8',
    title: 'Abhivyanjana 2027 — Cultural Committee Auditions Open',
    category: 'event',
    source: 'SAC',
    postedAt: '2026-10-29',
    importance: 1,
    schools: ['SOICT', 'SOE', 'SOBT', 'SOM', 'SOLJG', 'SOHSS', 'SOVSAS', 'SOUS'],
    summary: 'Auditions for music, dramatics, debate, photography, and fine arts clubs ahead of the annual cultural festival.',
  },
];

export const SEED_PYQS: PYQItem[] = [
  { id: 'pyq-1', subjectCode: 'CS101', subjectName: 'Problem Solving Using C', school: 'SOICT', programme: 'BCS', semester: 'I', year: 2025, examType: 'End Sem', downloads: 278, hasFile: true, status: 'approved' },
  { id: 'pyq-2', subjectCode: 'LAW102', subjectName: 'Constitutional Law of India I', school: 'SOLJG', programme: 'BALLB', semester: 'II', year: 2025, examType: 'End Sem', downloads: 215, hasFile: true, status: 'approved' },
  { id: 'pyq-3', subjectCode: 'CEN301', subjectName: 'Computer Networks', school: 'SOICT', programme: 'BCS', semester: 'V', year: 2025, examType: 'Mid Sem', downloads: 164, hasFile: true, status: 'approved' },
  { id: 'pyq-4', subjectCode: 'CSE205', subjectName: 'Database Management System', school: 'SOICT', programme: 'BCS', semester: 'III', year: 2025, examType: 'End Sem', downloads: 192, hasFile: true, status: 'approved' },
  { id: 'pyq-5', subjectCode: 'CSE207', subjectName: 'Computer Organization and Architecture', school: 'SOICT', programme: 'BCS', semester: 'III', year: 2024, examType: 'Mid Sem', downloads: 141, hasFile: true, status: 'approved' },
  { id: 'pyq-6', subjectCode: 'CSE203', subjectName: 'Data Structures & Algorithms', school: 'SOICT', programme: 'BCS', semester: 'III', year: 2025, examType: 'End Sem', downloads: 249, hasFile: true, status: 'approved' },
  { id: 'pyq-7', subjectCode: 'AI301', subjectName: 'Machine Learning Foundations', school: 'SOICT', programme: 'AI', semester: 'V', year: 2025, examType: 'End Sem', downloads: 128, hasFile: true, status: 'approved' },
  { id: 'pyq-8', subjectCode: 'AI303', subjectName: 'Natural Language Processing', school: 'SOICT', programme: 'AI', semester: 'V', year: 2024, examType: 'Back Paper', downloads: 76, hasFile: false, status: 'approved' },
  { id: 'pyq-9', subjectCode: 'ECE201', subjectName: 'Signals & Systems', school: 'SOE', programme: 'ECE', semester: 'III', year: 2024, examType: 'End Sem', downloads: 98, hasFile: true, status: 'approved' },
  { id: 'pyq-10', subjectCode: 'BT204', subjectName: 'Molecular Biology', school: 'SOBT', programme: 'BT', semester: 'IV', year: 2025, examType: 'Mid Sem', downloads: 84, hasFile: true, status: 'approved' },
  { id: 'pyq-11', subjectCode: 'MBA102', subjectName: 'Managerial Economics', school: 'SOM', programme: 'MBA', semester: 'I', year: 2025, examType: 'End Sem', downloads: 112, hasFile: true, status: 'approved' },
  { id: 'pyq-12', subjectCode: 'PSY201', subjectName: 'Cognitive Psychology', school: 'SOHSS', programme: 'BAPSY', semester: 'III', year: 2024, examType: 'Mid Sem', downloads: 63, hasFile: false, status: 'approved' },
];

export const SEED_EXAMS: ExamSlot[] = [
  { id: 'ex-1', subjectCode: 'CSE207', subjectName: 'Computer Organization & Architecture', paperId: 'ETCS-207', examDate: '2027-01-18', time: '09:30 AM – 12:30 PM', shift: 'Morning', room: 'ICT Exam Hall-1', phase: 'end', isSample: true },
  { id: 'ex-2', subjectCode: 'CSE205', subjectName: 'Database Management System', paperId: 'ETCS-205', examDate: '2027-01-21', time: '09:30 AM – 12:30 PM', shift: 'Morning', room: 'ICT Exam Hall-2', phase: 'end', isSample: true },
  { id: 'ex-3', subjectCode: 'CSE203', subjectName: 'Data Structures & Algorithms', paperId: 'ETCS-203', examDate: '2027-01-25', time: '09:30 AM – 12:30 PM', shift: 'Morning', room: 'Main Block B-104', phase: 'end', isSample: true },
  { id: 'ex-4', subjectCode: 'MAT201', subjectName: 'Discrete Structures', paperId: 'ETMA-201', examDate: '2027-01-28', time: '09:30 AM – 12:30 PM', shift: 'Morning', room: 'ICT Exam Hall-1', phase: 'end', isSample: true },
  { id: 'ex-5', subjectCode: 'CSE205P', subjectName: 'DBMS Practical & Viva', paperId: 'ETCS-205P', examDate: '2027-01-11', time: '10:00 AM – 01:00 PM', shift: 'Morning', room: 'ICT Lab-4', phase: 'practicals', isSample: true },
  { id: 'ex-6', subjectCode: 'CSE203P', subjectName: 'DSA Lab Practical', paperId: 'ETCS-203P', examDate: '2027-01-13', time: '02:00 PM – 05:00 PM', shift: 'Afternoon', room: 'ICT Lab-2', phase: 'practicals', isSample: true },
  { id: 'ex-7', subjectCode: 'MAT101', subjectName: 'Engineering Mathematics I (Back)', paperId: 'ETMA-101', examDate: '2027-01-16', time: '02:00 PM – 05:00 PM', shift: 'Afternoon', room: 'Exam Hall-3', phase: 'back', isSample: true },
  { id: 'ex-8', subjectCode: 'CSE207', subjectName: 'COA Mid-Semester Test', paperId: 'ETCS-207M', examDate: '2027-03-04', time: '10:00 AM – 11:30 AM', shift: 'Morning', room: 'LL104', phase: 'mid', isSample: true },
];

export const SEED_CALENDAR: CalendarEvent[] = [
  { id: 'cal-1', title: 'Winter Session Registration', dateFrom: '2027-01-04', dateTo: '2027-01-08', category: 'academic', description: 'Course registration and advisor approval for all schools.' },
  { id: 'cal-2', title: 'Makar Sankranti (Restricted Holiday)', dateFrom: '2027-01-14', category: 'holiday', description: 'University holiday list 2027.' },
  { id: 'cal-3', title: 'End-Semester Theory Examinations', dateFrom: '2027-01-18', dateTo: '2027-01-30', category: 'exam', description: 'Main theory exam cycle across all departments.' },
  { id: 'cal-4', title: 'Republic Day Celebration', dateFrom: '2027-01-26', category: 'holiday', description: 'Flag hoisting at the Central Lawn.' },
  { id: 'cal-5', title: 'Even Semester Classes Commence', dateFrom: '2027-02-01', category: 'academic', description: 'Regular timetable comes into effect.' },
  { id: 'cal-6', title: 'Mid-Semester Examinations', dateFrom: '2027-03-04', dateTo: '2027-03-10', category: 'exam', description: 'Mid-sem assessment week.' },
  { id: 'cal-7', title: 'Holi Break', dateFrom: '2027-03-22', dateTo: '2027-03-25', category: 'vacation', description: 'Mid-semester cultural break.' },
  { id: 'cal-8', title: 'Summer Internship & Vacation', dateFrom: '2027-05-24', dateTo: '2027-07-15', category: 'vacation', description: 'Industry training and summer recess.' },
];

export const SEED_EVENTS: CampusEvent[] = [
  {
    id: 'ev-1',
    title: 'Abhivyanjana 2027 — Annual Cultural Fest',
    category: 'Cultural',
    date: '2027-02-19',
    endDate: '2027-02-21',
    time: '10:00 AM – 09:00 PM',
    venue: 'Main Auditorium & Central Lawn',
    organiser: 'Student Affairs Council',
    description: 'Three vibrant days celebrating music, dramatics, classical & street dance battles, fine arts exhibitions, literary debates, and a star-night finale featuring student bands from all eight GBU schools.',
    isFree: true,
    entryFee: 'Free with GBU Student ID',
    registrationRequired: true,
    registrationNote: 'Open for solo & group stage performances via the SAC desk.',
    highlights: [
      'Day 1: Inauguration, Battle of Bands & Nukkad Natak',
      'Day 2: Fashion Walk, Solo Singing & Classical Dance',
      'Day 3: Fine Arts Expo, DJ Evening & Grand Finale',
    ],
    contactInfo: 'SAC Office · Admin Block, Room 108',
    isSample: true,
  },
  {
    id: 'ev-2',
    title: 'GBU HackSprint 4.0',
    category: 'Technical',
    date: '2027-02-06',
    endDate: '2027-02-07',
    time: '09:00 AM (24 Hours)',
    venue: 'SOICT Innovation Centre',
    organiser: 'Techno Cultural Club',
    description: 'Overnight campus hackathon focused on civic tech, AI study assistants, sustainability apps, and open-source campus tools. Mentors from GBU alumni and industry engineering teams will guide teams overnight.',
    isFree: true,
    entryFee: 'Free (Teams of 2–4)',
    registrationRequired: true,
    registrationNote: 'Submit your team name and idea track before 1 Feb 2027.',
    highlights: [
      'Tracks: Campus Tech, AI/ML, Cybersecurity & Open Source',
      'Midnight mentorship sprint & live hardware corner',
      'Certificates, swag & prizes for top 3 winning teams',
    ],
    contactInfo: 'Techno Cultural Club · ICT Lab-3',
    isSample: true,
  },
  {
    id: 'ev-3',
    title: 'Shauryautsav — Inter-School Sports Meet',
    category: 'Sports',
    date: '2027-02-27',
    endDate: '2027-03-01',
    time: '07:30 AM – 06:00 PM',
    venue: 'GBU Indoor Stadium & Track',
    organiser: 'Sports Board',
    description: 'Annual inter-school athletic and team sports championship covering track & field, football, badminton, basketball, table tennis, and volleyball across men’s and women’s divisions.',
    isFree: true,
    entryFee: 'Free entry for all students',
    registrationRequired: true,
    registrationNote: 'Register through your respective school sports coordinator.',
    highlights: [
      'March-past & opening torch relay at 8:00 AM',
      'Knockout brackets across 8 team and individual sports',
      'Rolling Championship Trophy awarded at closing ceremony',
    ],
    contactInfo: 'Sports Complex Reception',
    isSample: true,
  },
  {
    id: 'ev-4',
    title: 'Placement Readiness & Resume Clinic',
    category: 'Placement',
    date: '2027-01-15',
    time: '02:00 PM – 04:30 PM',
    venue: 'Seminar Hall, Admin Block',
    organiser: 'Corporate Relations Cell',
    description: 'Hands-on resume review, LinkedIn optimization, and mock technical/HR interview clinic led by recent GBU alumni working in software, consulting, and analytics roles.',
    isFree: true,
    entryFee: 'Free (Bring printed CV)',
    registrationRequired: false,
    highlights: [
      '1-on-1 resume teardowns with alumni reviewers',
      'Group discussion & aptitude strategy briefing',
      'Q&A covering summer internships & campus drives',
    ],
    contactInfo: 'CRC Office · Block-A First Floor',
    isSample: true,
  },
  {
    id: 'ev-5',
    title: 'Hands-on Embedded Systems Workshop',
    category: 'Workshop',
    date: '2027-01-22',
    time: '11:00 AM – 03:00 PM',
    venue: 'SOE Electronics Lab-2',
    organiser: 'Robotics Society',
    description: 'Interactive beginner-to-intermediate hardware lab covering sensor interfacing, ESP32/Arduino firmware debugging, and building a live mini telemetry project in small groups.',
    isFree: false,
    entryFee: '₹150 kit fee (optional take-home)',
    registrationRequired: true,
    registrationNote: 'Limited to 40 lab seats; register early at Robotics Society desk.',
    highlights: [
      'Guided breadboard & sensor wiring walkthrough',
      'Real-time serial plotter & Wi-Fi telemetry demo',
      'Participation certificate for all attendees',
    ],
    contactInfo: 'SOE Electronics Lab-2 · Block-B',
    isSample: true,
  },
];


export const SEED_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Aarav Sharma', school: 'SOICT', avatarId: 'tech-scholar', papersApproved: 14, points: 700 },
  { id: 'lb-2', name: 'Ananya Verma', school: 'SOLJG', avatarId: 'legal-eagle', papersApproved: 11, points: 550 },
  { id: 'lb-3', name: 'Rohan Mehta', school: 'SOE', avatarId: 'engineer', papersApproved: 9, points: 450 },
  { id: 'lb-4', name: 'Priya Singh', school: 'SOICT', avatarId: 'ai-researcher', papersApproved: 8, points: 400 },
  { id: 'lb-5', name: 'Ishita Gupta', school: 'SOBT', avatarId: 'bio-innovator', papersApproved: 7, points: 350 },
  { id: 'lb-6', name: 'Kabir Nair', school: 'SOM', avatarId: 'business-leader', papersApproved: 5, points: 250 },
  { id: 'lb-7', name: 'Meera Joshi', school: 'SOHSS', avatarId: 'campus-scribe', papersApproved: 4, points: 200 },
  { id: 'lb-8', name: 'Devansh Rao', school: 'SOVSAS', avatarId: 'quantum-physicist', papersApproved: 3, points: 150 },
];

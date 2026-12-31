import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import {
  APP_CONFIG,
  SCHOOL_THEMES,
  getAvatarsBySchool,
  getSchoolTheme,
  type SchoolCode,
} from './landingData';
import { RevealBlock } from './MotionPrimitives';

interface SchoolPickerSectionProps {
  isDark: boolean;
  onNotify: (msg: string) => void;
}

export function SchoolPickerSection({ isDark, onNotify }: SchoolPickerSectionProps) {
  const [selectedSchool, setSelectedSchool] = useState<SchoolCode>('SOICT');
  const school = getSchoolTheme(selectedSchool);
  const schoolAvatars = getAvatarsBySchool(selectedSchool);
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(
    schoolAvatars[0]?.id ?? 'tech-scholar',
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const nextList = getAvatarsBySchool(selectedSchool);
    if (nextList.length > 0 && !nextList.some((a) => a.id === selectedAvatarId)) {
      setSelectedAvatarId(nextList[0].id);
    }
  }, [selectedSchool, selectedAvatarId]);

  const activeAvatar =
    schoolAvatars.find((a) => a.id === selectedAvatarId) ?? schoolAvatars[0];

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(school.guestId);
    } catch {
      // Clipboard fallback ignored silently
    }
    setCopied(true);
    onNotify(`Copied sample ID ${school.guestId}`);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="schools"
      className="relative z-10 py-20 md:py-28 scroll-mt-20 overflow-hidden"
      aria-labelledby="schools-heading"
    >
      {/* Dynamic subtle ambient colour fade anchored to the chosen school */}
      <div
        aria-hidden="true"
        className="school-ambient-glow pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 68% 60% at 72% 46%, ${school.softTint} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 md:px-8">
        <RevealBlock className="max-w-[640px] mb-10">
          <p
            className="text-[13px] font-semibold mb-3 transition-colors duration-300"
            style={{ color: school.accent }}
          >
            Personalize your profile
          </p>
          <h2
            id="schools-heading"
            className="l-display text-[32px] md:text-[46px] font-bold leading-[1.08] mb-4"
            style={{ color: 'var(--l-ink)' }}
          >
            Pick your school. Pick your face.
          </h2>
          <p className="text-[16px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
            {APP_CONFIG.avatarCount} student avatars across all eight GBU schools — equalized for everyone and bundled offline inside the app. Select a school below to see the accent and profile card shift live.
          </p>
        </RevealBlock>

        {/* Interactive 8-School Selector */}
        <div
          role="tablist"
          aria-label="Choose a Gautam Buddha University school"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {SCHOOL_THEMES.map((item) => {
            const active = item.code === selectedSchool;
            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSchool(item.code)}
                className="px-4 min-h-[42px] rounded-xl text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all"
                style={{
                  backgroundColor: active ? item.accent : 'var(--l-surface)',
                  borderColor: active ? item.accent : 'var(--l-border)',
                  color: active ? '#ffffff' : 'var(--l-ink)',
                  boxShadow: active
                    ? `0 10px 24px -10px ${item.accent}88`
                    : 'none',
                }}
              >
                {item.code}
              </button>
            );
          })}
        </div>

        {/* Split Preview: Live Profile Card + Matching Avatar Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <div
              className="l-surface rounded-[28px] p-7 h-full flex flex-col justify-between transition-colors duration-300"
              style={{
                borderColor: `${school.accent}44`,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span
                    className="l-mono text-[12px] font-semibold"
                    style={{ color: school.accent }}
                  >
                    {school.code}
                  </span>
                  <span className="text-[12.5px]" style={{ color: 'var(--l-ink-3)' }}>
                    Guest Profile
                  </span>
                </div>

                <div className="flex flex-col items-center text-center mb-7">
                  <div
                    className="p-1.5 rounded-full mb-4 transition-colors duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${school.accent}, ${school.deep})`,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeAvatar?.id}
                        src={activeAvatar?.src}
                        alt={`${activeAvatar?.label} avatar for ${school.code}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0.4, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.4, scale: 0.92 }}
                        transition={{ duration: 0.2 }}
                        className="w-24 h-24 rounded-full object-cover block border-2"
                        style={{
                          borderColor: isDark ? '#141210' : '#ffffff',
                          backgroundColor: isDark ? '#221e1b' : '#f4eee6',
                        }}
                      />
                    </AnimatePresence>
                  </div>

                  <h3
                    className="l-display text-[22px] font-bold"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    {activeAvatar?.label}
                  </h3>
                  <p className="text-[13.5px] mt-1" style={{ color: 'var(--l-ink-2)' }}>
                    {school.fullName}
                  </p>
                  <p className="text-[12.5px] mt-1" style={{ color: 'var(--l-ink-3)' }}>
                    {school.sampleProgramme}
                  </p>
                </div>
              </div>

              <div
                className="rounded-2xl p-4 border flex items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--l-surface-subtle)',
                  borderColor: 'var(--l-border)',
                }}
              >
                <div>
                  <span className="block text-[11.5px] font-medium" style={{ color: 'var(--l-ink-3)' }}>
                    Sample Guest ID
                  </span>
                  <span
                    className="l-mono text-[15px] font-semibold"
                    style={{ color: 'var(--l-ink)' }}
                  >
                    {school.guestId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyId}
                  aria-label={`Copy sample Guest ID ${school.guestId}`}
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl text-[12.5px] font-semibold cursor-pointer border transition-colors whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--l-surface-strong)',
                    borderColor: copied ? school.accent : 'var(--l-border)',
                    color: copied ? school.accent : 'var(--l-ink)',
                  }}
                >
                  {copied ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy ID'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h3
                  className="l-display text-[20px] font-bold"
                  style={{ color: 'var(--l-ink)' }}
                >
                  {school.code} avatars
                </h3>
                <span className="text-[13px]" style={{ color: 'var(--l-ink-3)' }}>
                  {schoolAvatars.length} options · click to preview
                </span>
              </div>

              <div
                className={`grid gap-3.5 ${
                  schoolAvatars.length === 4 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {schoolAvatars.map((avatar) => {
                  const isSelected = avatar.id === activeAvatar?.id;
                  return (
                    <button
                      key={avatar.id}
                      type="button"
                      onClick={() => setSelectedAvatarId(avatar.id)}
                      aria-pressed={isSelected}
                      className="l-surface-plain rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer transition-all hover:-translate-y-0.5"
                      style={{
                        borderColor: isSelected ? school.accent : 'var(--l-border)',
                        boxShadow: isSelected
                          ? `0 0 0 1px ${school.accent}, 0 14px 28px -16px ${school.accent}99`
                          : undefined,
                      }}
                    >
                      <img
                        src={avatar.src}
                        alt={avatar.label}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-full object-cover mb-2.5 border"
                        style={{ borderColor: 'var(--l-border-glass)' }}
                      />
                      <span
                        className="text-[13px] font-semibold leading-snug"
                        style={{ color: 'var(--l-ink)' }}
                      >
                        {avatar.label}
                      </span>
                      <span
                        className="text-[11.5px] mt-0.5 capitalize"
                        style={{ color: 'var(--l-ink-3)' }}
                      >
                        {avatar.gender}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--l-ink-3)' }}>
              All avatars ship bundled inside the APK — no profile photo upload required, zero loading delay on campus data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

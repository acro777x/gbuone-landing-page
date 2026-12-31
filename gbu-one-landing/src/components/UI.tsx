import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { getAvatarSrc } from '../data/seedData';
import { useAppStore } from '../store/useAppStore';

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 430,
  damping: 31,
  mass: 0.76,
};

export const SPRING_SOFT = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 27,
  mass: 0.88,
};

export function useIsDark(): boolean {
  const themeMode = useAppStore((s) => s.themeMode);
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return themeMode === 'dark' || (themeMode === 'system' && systemDark);
}

export function LogoMark({
  size = 34,
  isDark,
  variant = 'auto',
  className = '',
}: {
  size?: number;
  isDark?: boolean;
  variant?: 'auto' | 'light' | 'dark';
  className?: string;
}) {
  const detectedDark = useIsDark();
  const resolvedDark = variant === 'dark' ? true : variant === 'light' ? false : (isDark ?? detectedDark);
  const src = resolvedDark ? '/brand/mark-dark.webp' : '/brand/mark-light.webp';

  return (
    <img
      src={src}
      alt="GBU One"
      width={size}
      height={size}
      draggable={false}
      referrerPolicy="no-referrer"
      className={`select-none shrink-0 block rounded-full object-cover ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: resolvedDark
          ? '0 0 18px -4px rgba(252, 108, 30, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.08)'
          : '0 4px 12px -4px rgba(194, 65, 12, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.85)',
      }}
    />
  );
}

export function OfficialSeal() {
  // Reserved slot per docs/LOGO_BRIEF.md — renders nothing until the official vector is supplied.
  return null;
}

export function Avatar({
  avatarId,
  name,
  isGuest = false,
  size = 42,
}: {
  avatarId?: string;
  name?: string;
  isGuest?: boolean;
  size?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [avatarId]);

  if ((isGuest && !avatarId) || imgFailed) {
    return (
      <div
        className="rounded-full flex items-center justify-center border shrink-0 font-semibold"
        style={{
          width: size,
          height: size,
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'var(--accent-border)',
          color: 'var(--accent)',
          fontSize: Math.round(size * 0.36),
        }}
      >
        {(name || 'G').slice(0, 1).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={getAvatarSrc(avatarId)}
      alt={name || 'Student avatar'}
      width={size}
      height={size}
      onError={() => setImgFailed(true)}
      referrerPolicy="no-referrer"
      className="rounded-full object-cover shrink-0 border"
      style={{
        width: size,
        height: size,
        borderColor: 'var(--border-glass)',
        backgroundColor: 'var(--surface-muted)',
      }}
    />
  );
}

export function GlassCard({
  children,
  className = '',
  accentBorder = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  accentBorder?: boolean;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`glass-card glass-card-tap rounded-[24px] text-left cursor-pointer w-full ${className}`}
        style={accentBorder ? { borderColor: 'var(--accent-border)' } : undefined}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      className={`glass-card rounded-[24px] text-left ${className}`}
      style={accentBorder ? { borderColor: 'var(--accent-border)' } : undefined}
    >
      {children}
    </div>
  );
}

export function Badge({
  label,
  tone = 'accent',
  icon,
  className = '',
}: {
  label: string;
  tone?: 'accent' | 'neutral' | 'success' | 'warning' | 'danger';
  icon?: React.ReactNode;
  className?: string;
}) {
  const map = {
    accent: { bg: 'var(--accent-soft)', fg: 'var(--accent)', border: 'transparent' },
    neutral: { bg: 'var(--surface-muted)', fg: 'var(--text-secondary)', border: 'var(--border-subtle)' },
    success: { bg: 'var(--success-soft)', fg: 'var(--success)', border: 'transparent' },
    warning: { bg: 'var(--warning-soft)', fg: 'var(--warning)', border: 'transparent' },
    danger: { bg: 'var(--danger-soft)', fg: 'var(--danger)', border: 'transparent' },
  };
  const c = map[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold tracking-wide whitespace-nowrap shrink-0 border ${className}`}
      style={{ backgroundColor: c.bg, color: c.fg, borderColor: c.border }}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

export function GlassChip({
  label,
  selected = false,
  onClick,
  onRemove,
  className = '',
}: {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-4 min-h-[38px] rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-[0.96] ${
        selected ? 'border' : 'glass-chip-idle'
      } ${className}`}
      style={
        selected
          ? {
              backgroundColor: 'var(--accent-fill)',
              borderColor: 'var(--accent-fill)',
              color: 'var(--on-accent)',
              boxShadow: '0 4px 12px rgba(194, 65, 12, 0.28)',
            }
          : {
              color: 'var(--text-secondary)',
            }
      }
    >
      <span>{label}</span>
      {selected && onRemove ? (
        <span
          role="button"
          tabIndex={0}
          aria-label={`Remove ${label} filter`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation();
              onRemove();
            }
          }}
          className="inline-flex items-center justify-center rounded-full hover:bg-white/20 p-0.5"
        >
          <X size={12} />
        </span>
      ) : null}
    </button>
  );
}

export function PillSegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  variant = 'accent',
}: {
  options: { value: T; label: string; icon?: React.ReactNode }[];
  value: T;
  onChange: (value: T, event?: React.MouseEvent<HTMLButtonElement>) => void;
  layoutId: string;
  ariaLabel: string;
  variant?: 'accent' | 'surface';
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="grid p-1 rounded-full border glass-chip-idle"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={(e) => onChange(opt.value, e)}
            className="relative min-h-[40px] px-2 rounded-full text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors flex items-center justify-center gap-1.5 active:scale-[0.96]"
            style={{
              color: active
                ? variant === 'accent'
                  ? 'var(--on-accent)'
                  : 'var(--accent)'
                : 'var(--text-secondary)',
            }}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-full"
                style={
                  variant === 'accent'
                    ? {
                        background:
                          'linear-gradient(135deg, #EA580C 0%, #C2410C 100%)',
                        boxShadow: '0 4px 14px rgba(194, 65, 12, 0.34)',
                      }
                    : {
                        backgroundColor: 'var(--surface-solid)',
                        boxShadow:
                          '0 3px 12px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                      }
                }
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {opt.icon ? (
                <motion.span
                  className="inline-flex items-center justify-center"
                  animate={{
                    scale: active ? 1.12 : 0.96,
                    rotate: active ? (opt.value === 'light' ? 20 : opt.value === 'dark' ? -12 : 0) : 0,
                  }}
                  transition={SPRING_SNAPPY}
                >
                  {opt.icon}
                </motion.span>
              ) : null}
              <span>{opt.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function LiquidSwitch({
  checked,
  onChange,
  ariaLabel,
  isDark = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  isDark?: boolean;
}) {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      whileTap="pressed"
      className="relative w-[54px] h-[30px] rounded-full shrink-0 cursor-pointer border p-[3px] flex items-center transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        background: checked
          ? 'linear-gradient(135deg, #FF6A2B 0%, #D94A11 58%, #C2410C 100%)'
          : isDark
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(15, 23, 42, 0.1)',
        borderColor: checked
          ? 'rgba(255, 190, 145, 0.45)'
          : isDark
            ? 'rgba(255, 255, 255, 0.14)'
            : 'rgba(15, 23, 42, 0.1)',
        boxShadow: checked
          ? 'inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 6px 16px -4px rgba(217, 74, 17, 0.52)'
          : 'inset 0 1.5px 4px rgba(0, 0, 0, 0.16)',
      }}
    >
      {/* Subtle track status indicator when off */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[9px] w-1.5 h-1.5 rounded-full transition-opacity duration-200"
        style={{
          backgroundColor: isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(15, 23, 42, 0.22)',
          opacity: checked ? 0 : 1,
        }}
      />

      {/* Spring-animated thumb with press squash-and-stretch and Check glyph */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: checked ? 24 : 0,
        }}
        variants={{
          pressed: {
            width: 28,
            x: checked ? 18 : 0,
          },
        }}
        transition={SPRING_SNAPPY}
        className="w-[22px] h-[22px] rounded-full flex items-center justify-center relative z-10"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F2EC 100%)',
          boxShadow: checked
            ? '0 2px 7px rgba(120, 35, 8, 0.34), inset 0 1px 0 #FFFFFF'
            : '0 2px 5px rgba(15, 23, 42, 0.22), inset 0 1px 0 #FFFFFF',
        }}
      >
        <motion.span
          initial={false}
          animate={{
            scale: checked ? 1 : 0.35,
            opacity: checked ? 1 : 0,
            rotate: checked ? 0 : -45,
          }}
          transition={{ type: 'spring', stiffness: 520, damping: 28 }}
          className="flex items-center justify-center"
          style={{ color: '#C2410C' }}
        >
          <Check size={12} strokeWidth={3.2} />
        </motion.span>
      </motion.span>
    </motion.button>
  );
}

export function ThemeToggleButton({
  isDark,
  onToggle,
}: {
  isDark: boolean;
  onToggle: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const uid = React.useId().replace(/:/g, '');
  const moonMaskId = `gbu-moon-${uid}`;
  const domeGradId = `gbu-dome-glow-${uid}`;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.045 }}
      whileTap={{ scale: 0.9 }}
      transition={SPRING_SNAPPY}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode (Dawn)' : 'Switch to dark mode (Dusk)'}
      className="relative w-[60px] h-[34px] rounded-full overflow-hidden border cursor-pointer shrink-0 select-none"
      style={{
        borderColor: isDark ? 'rgba(251, 191, 36, 0.34)' : 'rgba(234, 88, 12, 0.28)',
        boxShadow: isDark
          ? 'inset 0 1px 1px rgba(255, 255, 255, 0.14), 0 6px 18px -6px rgba(15, 23, 42, 0.72), 0 0 0 1px rgba(99, 102, 241, 0.18)'
          : 'inset 0 1px 1px rgba(255, 255, 255, 0.85), 0 6px 16px -6px rgba(234, 88, 12, 0.34)',
        transition: 'border-color 0.45s ease, box-shadow 0.45s ease',
      }}
    >
      {/* Living Sky Layer: Warm Morning Saffron (Light) <-> Shanti Sarovar Twilight (Dark) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #FFE4B5 0%, #FDBA74 58%, #EA580C 100%)',
        }}
      />
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #090D1C 0%, #1B2040 60%, #3E2738 100%)',
        }}
      />

      {/* Momentary golden-saffron flash across rim on tap */}
      <motion.span
        aria-hidden="true"
        key={isDark ? 'dome-flash-dusk' : 'dome-flash-dawn'}
        initial={{ x: isDark ? '120%' : '-120%', opacity: 0.85 }}
        animate={{ x: isDark ? '-120%' : '120%', opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 w-7 -skew-x-12 z-20"
        style={{
          background: isDark
            ? 'linear-gradient(90deg, transparent, rgba(199, 210, 254, 0.55), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.72), transparent)',
        }}
      />

      {/* Miniature GBU Horizon Scene SVG */}
      <svg
        viewBox="0 0 60 34"
        fill="none"
        className="relative z-10 w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <mask id={moonMaskId}>
            <rect x="0" y="0" width="60" height="34" fill="white" />
            <circle cx="47.2" cy="9.2" r="4.2" fill="black" />
          </mask>
          <radialGradient id={domeGradId} cx="50%" cy="100%" r="75%">
            <stop offset="0%" stopColor={isDark ? '#F59E0B' : '#FEF08A'} stopOpacity={isDark ? '0.62' : '0.7'} />
            <stop offset="100%" stopColor={isDark ? '#F59E0B' : '#FEF08A'} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient backlit glow rising right behind the dome */}
        <ellipse cx="30" cy="30" rx="20" ry="12" fill={`url(#${domeGradId})`} />

        {/* Rising / Setting Golden Sun (arcs left-up in Day, dips below horizon in Night) */}
        <motion.g
          initial={false}
          animate={{
            x: isDark ? -12 : 0,
            y: isDark ? 20 : 0,
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.65 : 1,
          }}
          transition={{ type: 'spring', stiffness: 210, damping: 22 }}
          style={{ originX: '15px', originY: '13px' }}
        >
          <circle cx="15" cy="13" r="6.8" fill="#FEF3C7" fillOpacity="0.4" />
          <circle cx="15" cy="13" r="4.6" fill="#FFF7D6" />
        </motion.g>

        {/* Soft Day Cloud Puff (drifts away at dusk) */}
        <motion.g
          initial={false}
          animate={{
            x: isDark ? 16 : 0,
            opacity: isDark ? 0 : 0.88,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M39.5 14.5H50.5C52.1 14.5 53.2 13.4 53.2 12C53.2 10.7 52.2 9.6 50.9 9.5C50.4 7.8 48.9 6.6 47.1 6.6C45.1 6.6 43.4 8.1 43.2 10.1C42.9 10 42.6 9.9 42.2 9.9C40.7 9.9 39.5 11.1 39.5 12.6C39.5 13.6 39.5 14.5 39.5 14.5Z"
            fill="#FFFBF5"
          />
        </motion.g>

        {/* Night Crescent Moon (rises gracefully into twilight sky) */}
        <motion.g
          initial={false}
          animate={{
            x: isDark ? 0 : 14,
            y: isDark ? 0 : 18,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : 35,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 22, delay: isDark ? 0.05 : 0 }}
          style={{ originX: '44px', originY: '11.5px' }}
        >
          <circle cx="44" cy="11.5" r="7" fill="#C7D2FE" fillOpacity="0.16" />
          <circle cx="44" cy="11.5" r="4.8" fill="#FEF9C3" mask={`url(#${moonMaskId})`} />
        </motion.g>

        {/* Twinkling Campus Night Stars */}
        <motion.circle
          cx="12.5"
          cy="8.5"
          r="1.05"
          fill="#FEF08A"
          initial={false}
          animate={{
            scale: isDark ? [0, 1.35, 1] : 0,
            opacity: isDark ? 0.95 : 0,
          }}
          transition={{ duration: 0.42, delay: isDark ? 0.14 : 0 }}
          style={{ originX: '12.5px', originY: '8.5px' }}
        />
        <motion.circle
          cx="19.8"
          cy="12.6"
          r="0.72"
          fill="#E0E7FF"
          initial={false}
          animate={{
            scale: isDark ? [0, 1.3, 1] : 0,
            opacity: isDark ? 0.85 : 0,
          }}
          transition={{ duration: 0.36, delay: isDark ? 0.22 : 0 }}
          style={{ originX: '19.8px', originY: '12.6px' }}
        />
        <motion.circle
          cx="26.5"
          cy="6.8"
          r="0.8"
          fill="#FDE68A"
          initial={false}
          animate={{
            scale: isDark ? [0, 1.25, 1] : 0,
            opacity: isDark ? 0.9 : 0,
          }}
          transition={{ duration: 0.38, delay: isDark ? 0.28 : 0 }}
          style={{ originX: '26.5px', originY: '6.8px' }}
        />

        {/* Minimal Campus Horizon & Architectural Stupa Dome Silhouette (motif only) */}
        <path
          d="M0 34V29.5C11 26.8 18 26.2 30 26.2C42 26.2 49 26.8 60 29.5V34H0Z"
          fill={isDark ? '#0B0F1A' : '#9A3412'}
          style={{ transition: 'fill 0.45s ease' }}
        />
        {/* Stepped base + dome cupola + tiered spire */}
        <g
          fill={isDark ? '#171C2E' : '#C2410C'}
          stroke={isDark ? 'rgba(251, 191, 36, 0.55)' : 'rgba(255, 247, 237, 0.72)'}
          strokeWidth="0.65"
          strokeLinejoin="round"
          style={{ transition: 'fill 0.45s ease, stroke 0.45s ease' }}
        >
          <path d="M17.5 29.2C17.5 21.8 23.1 17.5 30 17.5C36.9 17.5 42.5 21.8 42.5 29.2H17.5Z" />
          <path d="M25.8 17.7H34.2L33 15.2H27L25.8 17.7Z" />
          <path d="M27.6 15.2H32.4L31.4 13.1H28.6L27.6 15.2Z" />
          <path d="M29.1 13.1H30.9L30 8.8L29.1 13.1Z" />
        </g>

        {/* Subtle warm doorway lantern arch illuminated at night */}
        <motion.path
          d="M28.1 29.5V25.6C28.1 24.5 28.95 23.7 30 23.7C31.05 23.7 31.9 24.5 31.9 25.6V29.5H28.1Z"
          initial={false}
          animate={{
            fill: isDark ? '#FBBF24' : '#FFEDD5',
            fillOpacity: isDark ? 0.92 : 0.65,
          }}
          transition={{ duration: 0.45 }}
        />
      </svg>
    </motion.button>
  );
}

export function PillButton({
  label,
  onClick,
  variant = 'primary',
  icon,
  disabled = false,
  fullWidth = false,
  className = '',
}: {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'muted' | 'danger';
  icon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--accent-fill)',
      color: 'var(--on-accent)',
      borderColor: 'var(--accent-fill)',
      boxShadow: '0 6px 18px -4px rgba(194, 65, 12, 0.4)',
    },
    outline: {
      backgroundColor: 'var(--accent-soft)',
      color: 'var(--accent)',
      borderColor: 'var(--accent-border)',
    },
    muted: {
      backgroundColor: 'var(--surface-alt)',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-subtle)',
    },
    danger: {
      backgroundColor: 'var(--danger-soft)',
      color: 'var(--danger)',
      borderColor: 'var(--danger)',
    },
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full text-[14px] font-semibold whitespace-nowrap border transition-all cursor-pointer active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      style={styles[variant]}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function ModalSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-[6px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={SPRING_SOFT}
            className="glass-sheet relative z-10 w-full max-w-[448px] max-h-[86vh] rounded-t-[30px] sm:rounded-[30px] flex flex-col overflow-hidden"
          >
            <div className="flex justify-center pt-2.5 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--divider)' }} />
            </div>
            {title ? (
              <div
                className="flex items-center justify-between px-5 py-3 border-b shrink-0"
                style={{ borderColor: 'var(--divider)' }}
              >
                <h2 className="font-display text-[17px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: 'var(--surface-muted)', color: 'var(--text-primary)' }}
                >
                  <X size={17} />
                </button>
              </div>
            ) : null}
            <div className="overflow-y-auto px-5 py-4">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export function Toast({
  message,
  onClose,
}: {
  message: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const t = window.setTimeout(onClose, 2600);
    return () => window.clearTimeout(t);
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={SPRING_SNAPPY}
          className="fixed top-[68px] sm:top-[86px] left-1/2 -translate-x-1/2 z-[70] max-w-[360px] px-2"
        >
          <div
            className="px-4 py-2.5 rounded-full text-[12px] font-semibold backdrop-blur-2xl shadow-lg text-center"
            style={{
              backgroundColor: 'var(--text-primary)',
              color: 'var(--surface-solid)',
            }}
          >
            {message}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

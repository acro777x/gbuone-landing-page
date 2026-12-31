import { type MouseEvent, type ReactNode, useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Thin saffron-to-indigo reading progress hairline pinned to the sticky header.
 * Runs entirely on compositor scaleX.
 */
export function ScrollProgressRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] origin-left z-50"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #ff6a2b 0%, #f59e0b 45%, #6366f1 100%)',
      }}
    />
  );
}

interface CountUpValueProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Zero-rerender scroll-triggered counter using Framer Motion's animate() to
 * mutate the DOM text node directly. Always displays the final value if
 * reduced motion is enabled.
 */
export function CountUpValue({
  value,
  suffix = '',
  duration = 1.15,
  className = '',
}: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReduced) {
      node.textContent = `${value}${suffix}`;
      return;
    }

    if (!inView) return;

    const controls = animate(0, value, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate(latest) {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix, duration, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefersReduced ? `${value}${suffix}` : `0${suffix}`}
    </span>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function RevealBlock({
  children,
  delay = 0,
  y = 20,
  className = '',
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Interactive pointer-tracked radial light sheen for desktop cards.
 * Mutates CSS custom properties directly via ref (zero React re-renders).
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      className={`l-spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}

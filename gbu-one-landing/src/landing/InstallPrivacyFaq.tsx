import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { LogoMark } from '../components/UI';
import { APP_CONFIG, FAQ_ITEMS, truncateChecksum, type VisitorPlatform } from './landingData';
import { RevealBlock, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface InstallPrivacyFaqProps {
  platform: VisitorPlatform;
  onReplaySplash: () => void;
  onNotify: (msg: string) => void;
}

const INSTALL_STEPS = [
  {
    number: '01',
    title: 'Download the Android APK',
    body: 'Grab the latest verified release directly below. Android displays a standard prompt for apps installed outside the Play Store.',
  },
  {
    number: '02',
    title: 'Allow install from your browser',
    body: 'Open the downloaded file and toggle “Install unknown apps” once for your browser when prompted.',
  },
  {
    number: '03',
    title: 'Pick your school and section',
    body: 'Launch GBU One, select your school, semester, and section — your week and offline notices are ready in seconds.',
  },
];

export function InstallPrivacyFaq({
  platform,
  onReplaySplash,
  onNotify,
}: InstallPrivacyFaqProps) {
  const [shaCopied, setShaCopied] = useState(false);

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(APP_CONFIG.sha256);
    } catch {
      // Ignore clipboard permission errors silently
    }
    setShaCopied(true);
    onNotify('SHA-256 checksum copied');
    window.setTimeout(() => setShaCopied(false), 1800);
  };

  return (
    <>
      {/* Privacy & Guest-First Architecture */}
      <section
        id="privacy"
        className="relative z-10 py-20 md:py-24 scroll-mt-20 border-t"
        style={{ borderColor: 'var(--l-divider)' }}
        aria-labelledby="privacy-heading"
      >
        <div className="max-w-[1160px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--l-accent)' }}>
                Privacy by default
              </p>
              <h2
                id="privacy-heading"
                className="l-display text-[32px] md:text-[42px] font-bold leading-[1.1] mb-4"
                style={{ color: 'var(--l-ink)' }}
              >
                No sign-up. No university password.
              </h2>
              <p className="text-[16px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                Start immediately as a guest. Your points, uploaded papers, saved circulars, and campus cards work right away — create an optional account later and everything transfers across automatically.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="l-surface-plain rounded-2xl p-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'var(--l-accent-soft)', color: 'var(--l-accent)' }}
                >
                  <ShieldCheck size={20} aria-hidden="true" />
                </div>
                <h3
                  className="l-display text-[19px] font-bold mb-2"
                  style={{ color: 'var(--l-ink)' }}
                >
                  Isolated webmail view
                </h3>
                <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                  GBU webmail opens in its own isolated window. The app never reads, logs, stores, or transmits your university credentials.
                </p>
              </div>

              <div className="l-surface-plain rounded-2xl p-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.14)',
                    color: 'var(--l-success)',
                  }}
                >
                  <Lock size={20} aria-hidden="true" />
                </div>
                <h3
                  className="l-display text-[19px] font-bold mb-2"
                  style={{ color: 'var(--l-ink)' }}
                >
                  Device-only campus cards
                </h3>
                <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                  Photos of your Student ID and Mess Card stay strictly inside local device storage — zero server uploads or cloud sync.
                </p>
              </div>

              <div
                className="sm:col-span-2 rounded-2xl px-6 py-4 border flex flex-wrap items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--l-surface-subtle)',
                  borderColor: 'var(--l-border)',
                }}
              >
                <div className="flex items-center gap-3 text-[14px] font-semibold" style={{ color: 'var(--l-ink)' }}>
                  <span className="l-mono" style={{ color: 'var(--l-accent)' }}>
                    GBU-78A4B2
                  </span>
                  <ArrowRight size={15} style={{ color: 'var(--l-ink-3)' }} aria-hidden="true" />
                  <span>Full Account (optional)</span>
                </div>
                <span className="text-[13px]" style={{ color: 'var(--l-ink-2)' }}>
                  Points &amp; approved uploads carry over intact
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Install Steps (the ONLY numbered section) */}
      <section
        id="install"
        className="relative z-10 py-20 md:py-24 scroll-mt-20 border-t"
        style={{ borderColor: 'var(--l-divider)' }}
        aria-labelledby="install-heading"
      >
        <div className="max-w-[1160px] mx-auto px-5 md:px-8">
          <RevealBlock className="max-w-[580px] mb-12">
            <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--l-accent)' }}>
              Android package · {APP_CONFIG.packageId}
            </p>
            <h2
              id="install-heading"
              className="l-display text-[32px] md:text-[44px] font-bold leading-[1.08]"
              style={{ color: 'var(--l-ink)' }}
            >
              How to install
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10" stagger={0.09}>
            {INSTALL_STEPS.map((step) => (
              <StaggerItem key={step.number}>
                <div className="l-surface-plain rounded-2xl p-6 h-full flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <span
                      className="l-mono block text-[13px] font-semibold mb-4"
                      style={{ color: 'var(--l-accent)' }}
                    >
                      {step.number}
                    </span>
                    <h3
                      className="l-display text-[20px] font-bold leading-snug mb-2.5"
                      style={{ color: 'var(--l-ink)' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--l-ink-2)' }}>
                      {step.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Verified Checksum Strip */}
          <div className="l-surface rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[12px] font-semibold mb-1.5" style={{ color: 'var(--l-ink-3)' }}>
                APK SHA-256 Checksum · v{APP_CONFIG.version} · {APP_CONFIG.apkSize} · Updated {APP_CONFIG.updatedLabel}
              </p>
              <code
                className="l-mono block text-[13px] md:text-[13.5px] break-all md:break-normal"
                style={{ color: 'var(--l-ink)' }}
                title={APP_CONFIG.sha256}
              >
                <span className="hidden sm:inline">{APP_CONFIG.sha256}</span>
                <span className="sm:hidden">{truncateChecksum(APP_CONFIG.sha256, 12)}</span>
              </code>
              <p className="text-[12.5px] mt-1.5" style={{ color: 'var(--l-ink-3)' }}>
                Verify locally with <code className="l-mono">sha256sum gbu-one.apk</code> or{' '}
                <code className="l-mono">certutil -hashfile gbu-one.apk SHA256</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyChecksum}
              aria-label="Copy APK SHA-256 checksum"
              className="btn-premium-secondary shrink-0"
            >
              {shaCopied ? (
                <Check size={15} style={{ color: 'var(--l-success)' }} aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
              <span>{shaCopied ? 'Copied' : 'Copy checksum'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ (native accessible details/summary) */}
      <section
        id="faq"
        className="relative z-10 py-20 md:py-24 scroll-mt-20 border-t"
        style={{ borderColor: 'var(--l-divider)' }}
        aria-labelledby="faq-heading"
      >
        <div className="max-w-[820px] mx-auto px-5 md:px-8">
          <h2
            id="faq-heading"
            className="l-display text-[32px] md:text-[42px] font-bold leading-[1.1] mb-10"
            style={{ color: 'var(--l-ink)' }}
          >
            Questions, answered plainly
          </h2>

          <div className="flex flex-col">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                className={`l-faq group border-b ${idx === 0 ? 'border-t' : ''}`}
                style={{ borderColor: 'var(--l-divider)' }}
              >
                <summary
                  className="flex items-center justify-between gap-4 py-5 cursor-pointer text-[16.5px] md:text-[17.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ color: 'var(--l-ink)' }}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="l-faq-chevron shrink-0"
                    style={{ color: 'var(--l-ink-3)' }}
                  />
                </summary>
                <p
                  className="pb-5 text-[15px] leading-[1.65] max-w-[64ch]"
                  style={{ color: 'var(--l-ink-2)' }}
                >
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section
        id="download"
        className="relative z-10 py-20 md:py-28 px-5 md:px-8"
        aria-labelledby="closing-heading"
      >
        <div
          className="max-w-[1160px] mx-auto rounded-[32px] px-6 py-14 md:px-14 md:py-20 text-center relative overflow-hidden border"
          style={{
            background: 'var(--l-closing-bg)',
            borderColor: 'rgba(255, 224, 198, 0.14)',
            boxShadow: '0 32px 72px -24px rgba(16, 10, 6, 0.55)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[280px] rounded-full blur-3xl opacity-45"
            style={{ background: 'radial-gradient(circle, rgba(255, 118, 42, 0.55), transparent 72%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 w-[400px] h-[260px] rounded-full blur-3xl opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.5), transparent 72%)' }}
          />

          <div className="relative z-10 max-w-[620px] mx-auto">
            <h2
              id="closing-heading"
              className="l-display text-[32px] md:text-[48px] font-bold leading-[1.08] text-[#faf6f2] mb-4"
            >
              Next class starts soon. Know where it is.
            </h2>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[#cfc3b8] mb-9 max-w-[46ch] mx-auto text-balance">
              {platform === 'ios'
                ? `GBU One is Android only right now. Email ${APP_CONFIG.contactEmail} to hear when iOS is ready.`
                : 'Take your timetable, circulars, and past year papers offline before exam week.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              {platform === 'ios' ? (
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="btn-premium-ivory w-full sm:w-auto"
                >
                  <Mail size={17} aria-hidden="true" />
                  <span>{APP_CONFIG.contactEmail}</span>
                </a>
              ) : (
                <>
                  <a
                    href={APP_CONFIG.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium-ivory w-full sm:w-auto"
                  >
                    <Download size={17} aria-hidden="true" />
                    <span>Download for Android</span>
                  </a>
                  <a
                    href={`mailto:${APP_CONFIG.contactEmail}`}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] text-[14.5px] font-semibold text-[#f5ede4] border border-white/20 hover:border-white/40 transition-colors whitespace-nowrap w-full sm:w-auto"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>{APP_CONFIG.contactEmail}</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer
        className="relative z-10 text-[#c9beb4] py-14 border-t"
        style={{
          backgroundColor: 'var(--l-footer-bg)',
          borderColor: 'rgba(255, 232, 214, 0.08)',
        }}
      >
        <div className="max-w-[1160px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
            <div className="max-w-[340px]">
              <div className="flex items-center gap-2.5 mb-3">
                <LogoMark size={30} variant="dark" />
                <span className="l-display text-[18px] font-bold text-[#faf6f2]">
                  GBU One
                </span>
              </div>
              <p className="text-[14px] leading-relaxed text-[#a89d93]">
                Offline-first student companion for Gautam Buddha University, Greater Noida.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-[14px]">
              <a href="#features" className="hover:text-white transition-colors">
                Features
              </a>
              <a href="#schools" className="hover:text-white transition-colors">
                Schools
              </a>
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#install" className="hover:text-white transition-colors">
                Install
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="hover:text-white transition-colors"
              >
                {APP_CONFIG.contactEmail}
              </a>
              <button
                type="button"
                onClick={onReplaySplash}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Replay intro</span>
              </button>
            </nav>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#968b81]">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span>Made by</span>
              <a
                href={APP_CONFIG.makerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-kavirox font-bold text-[#4ADE80] hover:text-[#86EFAC] transition-colors"
              >
                {APP_CONFIG.makerName}
              </a>
              <span>· {APP_CONFIG.packageId}</span>
            </div>
            {/* OfficialSeal slot: reserved for the official university vector supplied by administration. Do not draw. */}
            <div>
              Not operated by Gautam Buddha University.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

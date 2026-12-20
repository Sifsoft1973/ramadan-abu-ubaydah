import { useEffect, useMemo, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import { ChannelHighlightsSection } from './components/ChannelHighlightsSection';
import { CountdownDisplay } from './components/CountdownDisplay';
import { HijriProgressBar } from './components/HijriProgressBar';
import { CrescentMark } from './components/IslamicEmblems';
import { ShareSection } from './components/ShareSection';
import { SpiritualQuotesBox } from './components/SpiritualQuotesBox';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import {
  DEFAULT_THEME_ID,
  THEME_STORAGE_KEY,
  ThemeId,
  resolveInitialTheme,
} from './data/themes';
import {
  calculateCountdown,
  calculatePeriodProgress,
} from './utils/countdown';

const BACKDROP_IMAGE = '/src/assets/images/mosque_night_backdrop_1797748013303.jpg';
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@les-faits';

function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

function getInitialTheme(): ThemeId {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME_ID;
  }
  try {
    return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME_ID;
  }
}

export default function App() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [bgLoaded, setBgLoaded] = useState(true);
  const [activeTheme, setActiveTheme] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }, [activeTheme]);

  const countdown = useMemo(() => calculateCountdown(nowMs), [nowMs]);
  const progress = useMemo(() => calculatePeriodProgress(nowMs), [nowMs]);

  const scrollToShare = () => {
    const el = document.getElementById('share');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-x-hidden theme-transition"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Full-bleed atmospheric mosque backdrop with theme-aware scrim */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {bgLoaded && (
          <img
            src={BACKDROP_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgLoaded(false)}
            className="w-full h-full object-cover object-[center_78%] scale-[1.06] theme-transition"
            style={{ opacity: 'var(--bg-backdrop-opacity)' }}
          />
        )}
        <div
          className="absolute inset-0 theme-transition"
          style={{ background: 'var(--bg-scrim)' }}
        />
        <div className="absolute inset-0 islamic-pattern-layer" />
      </div>

      {/* Responsive Header Navbar with 5-Dot Theme Switcher */}
      <header
        className="relative z-30 w-full border-b backdrop-blur-md theme-transition"
        style={{
          backgroundColor: 'var(--header-bg)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
          <div className="py-2.5 lg:py-0 lg:h-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 lg:gap-4">
            {/* Brand Title + Bold Glowing الصوافين */}
            <div className="flex items-center justify-center lg:justify-start shrink-0">
              <a
                href="#top"
                className="inline-flex items-baseline gap-2 text-[15px] sm:text-lg font-bold whitespace-nowrap shrink-0 theme-transition"
                style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
              >
                <span>مسجد أبو عبيدة بن الجراح</span>
                <span
                  className="glowing-gold-text text-[1.08rem] sm:text-[1.3rem] leading-none"
                  style={{ fontFamily: 'var(--font-sans-ar)' }}
                >
                  الصوافين
                </span>
              </a>
            </div>

            {/* Primary Navigation (Centered single-row on xl desktop) */}
            <nav
              aria-label="التنقل الرئيسي"
              className="hidden xl:flex items-center justify-center gap-4 2xl:gap-6 text-sm font-medium theme-transition shrink-0"
              style={{ color: 'var(--text-secondary)' }}
            >
              <a href="#countdown" className="hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
                العد التنازلي
              </a>
              <a href="#progress" className="hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
                تقدم العام
              </a>
              <a href="#duas" className="hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
                أدعية رمضان
              </a>
              <a href="#share" className="hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
                المشاركة
              </a>
            </nav>

            {/* Actions: Labeled Theme Switcher + YouTube Channel + Share */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-2 shrink-0">
              <div className="w-full sm:w-auto flex justify-center order-2 sm:order-none">
                <ThemeSwitcher activeTheme={activeTheme} onSelectTheme={setActiveTheme} />
              </div>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="order-1 sm:order-none min-h-[40px] sm:min-h-[38px] px-3 py-1.5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FF0000] hover:bg-[#e00000] active:scale-[0.98] text-white text-xs sm:text-[13px] font-bold shadow-[0_6px_20px_-8px_rgba(255,0,0,0.65)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#02120e]"
              >
                <YouTubeIcon className="w-4 h-4 text-white shrink-0" />
                <span>قناة حقائق الدينية</span>
              </a>

              <button
                type="button"
                onClick={scrollToShare}
                className="order-1 sm:order-none min-h-[40px] sm:min-h-[38px] px-3 py-1.5 text-xs sm:text-[13px] font-medium border rounded-lg cursor-pointer whitespace-nowrap shrink-0 theme-transition focus-visible:outline-none focus-visible:ring-2"
                style={{
                  color: 'var(--accent-bright)',
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--control-bg)',
                }}
              >
                مشاركة الصفحة
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated Horizontal Navigation Strip on Mobile & Tablet Screens (< xl) */}
        <nav
          aria-label="التنقل السريع"
          className="xl:hidden border-t theme-transition"
          style={{
            backgroundColor: 'var(--nav-strip-bg)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div
            className="max-w-7xl mx-auto px-2 sm:px-6 flex items-center justify-center gap-3 sm:gap-8 text-[13px] sm:text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a href="#countdown" className="min-h-[44px] px-1.5 inline-flex items-center hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
              العد التنازلي
            </a>
            <a href="#progress" className="min-h-[44px] px-1.5 inline-flex items-center hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
              تقدم العام
            </a>
            <a href="#duas" className="min-h-[44px] px-1.5 inline-flex items-center hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
              أدعية رمضان
            </a>
            <a href="#share" className="min-h-[44px] px-1.5 inline-flex items-center hover:opacity-80 transition-opacity whitespace-nowrap shrink-0">
              المشاركة
            </a>
          </div>
        </nav>
      </header>

      {/* Main Content Stage */}
      <main id="top" className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-14 flex flex-col justify-center gap-6 sm:gap-7">
        {/* Hero Heading Block */}
        <section className="text-center space-y-2 sm:space-y-2.5">
          <div className="flex justify-center">
            <CrescentMark className="w-16 h-16" />
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.2] text-balance theme-transition"
            style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
          >
            مسجد أبو عبيدة بن الجراح
          </h1>

          {/* Regal Prominent Hero Subtitle */}
          <p
            className="hero-gold-subtitle text-2xl sm:text-[2.1rem] font-extrabold leading-[1.25] tracking-wide"
            style={{ fontFamily: 'var(--font-sans-ar)' }}
          >
            — الصوافين —
          </p>

          <p
            className="text-[15px] sm:text-lg max-w-2xl mx-auto leading-relaxed text-balance theme-transition"
            style={{ color: 'var(--text-secondary)' }}
          >
            العد التنازلي لاستقبال شهر رمضان المبارك{' '}
            <span className="whitespace-nowrap">1448 هـ</span>
          </p>

          {/* Clean unboxed metadata */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-xs sm:text-sm theme-transition"
            style={{ color: 'var(--text-accent-soft)' }}
          >
            <span>الموافق ليوم الاثنين 8 فيفري 2027</span>
            <span aria-hidden="true" className="opacity-45">·</span>
            <span className="whitespace-nowrap">السنة الهجرية 1448 هـ</span>
          </div>
        </section>

        {/* Primary Glassmorphism Card: Digital Countdown + Glowing Progress Bar */}
        <section
          aria-label="البطاقة الرئيسية للعد التنازلي"
          className="glass-panel rounded-2xl sm:rounded-3xl px-4 sm:px-10 py-6 sm:py-9"
        >
          <CountdownDisplay countdown={countdown} />
          <HijriProgressBar progress={progress} />
        </section>

        {/* Spiritual Touch: Auto-rotating Ramadan Duas Box */}
        <SpiritualQuotesBox />

        {/* Interactive Smart Share Section */}
        <ShareSection
          remainingDays={progress.remainingDays}
          isArrived={countdown.isArrived}
        />

        {/* Channel Highlights: Faith Stories from YouTube Channel */}
        <ChannelHighlightsSection channelUrl={YOUTUBE_CHANNEL_URL} />
      </main>

      {/* Quiet Footer */}
      <footer
        className="relative z-10 border-t theme-transition"
        style={{
          backgroundColor: 'var(--footer-bg)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 pb-24 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-center sm:text-start text-xs sm:text-sm theme-transition"
          style={{ color: 'var(--text-muted)' }}
        >
          <p>مسجد أبو عبيدة بن الجراح (الصوافين) — العد التنازلي لشهر رمضان 1448 هـ</p>
          <p>بانتظار هلال الخير والبركة · الاثنين 8 فيفري 2027</p>
        </div>
      </footer>

      {/* Floating Back to Top Button (Bottom-Right with vivid heartbeatGlow) */}
      <BackToTopButton />
    </div>
  );
}

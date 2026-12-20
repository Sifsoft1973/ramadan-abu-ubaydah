import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ROTATION_INTERVAL_MS, SPIRITUAL_QUOTES } from '../data/duas';
import { GeometricDivider } from './IslamicEmblems';

export function SpiritualQuotesBox() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % SPIRITUAL_QUOTES.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentQuote = SPIRITUAL_QUOTES[activeIndex];

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % SPIRITUAL_QUOTES.length);
  };

  const handlePrevious = () => {
    setActiveIndex((current) => (current - 1 + SPIRITUAL_QUOTES.length) % SPIRITUAL_QUOTES.length);
  };

  return (
    <section
      id="duas"
      aria-label="أدعية وعبارات استقبال رمضان"
      className="scroll-mt-4 glass-panel-soft rounded-2xl px-4 sm:px-10 py-5 sm:py-6 text-center"
    >
      <GeometricDivider className="max-w-xs mx-auto mb-4" />

      <div
        key={currentQuote.id}
        className="dua-reveal min-h-[96px] sm:min-h-[86px] flex flex-col items-center justify-center gap-2.5"
        aria-live="polite"
      >
        <blockquote
          data-testid="active-dua-text"
          className="text-xl sm:text-2xl lg:text-[1.6rem] leading-[1.75] max-w-3xl text-balance theme-transition"
          style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
        >
          «{currentQuote.text}»
        </blockquote>
        <p className="text-xs sm:text-sm tracking-wide theme-transition" style={{ color: 'var(--text-accent-soft)' }}>
          {currentQuote.subtitle}
        </p>
      </div>

      {/* Subtle rotation controls and quote indicators */}
      <div
        className="mt-5 pt-4 border-t flex items-center justify-between gap-4 theme-transition"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="الدعاء السابق"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border cursor-pointer theme-transition focus-visible:outline-none focus-visible:ring-2"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--control-bg)',
            }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'استئناف التبديل التلقائي' : 'إيقاف التبديل التلقائي مؤقتاً'}
            aria-pressed={isPaused}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border cursor-pointer theme-transition focus-visible:outline-none focus-visible:ring-2"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--control-bg)',
            }}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="الدعاء التالي"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border cursor-pointer theme-transition focus-visible:outline-none focus-visible:ring-2"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--control-bg)',
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1" role="tablist" aria-label="اختر دعاءً">
          {SPIRITUAL_QUOTES.map((quote, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={quote.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`عرض الدعاء رقم ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className="min-h-[32px] px-1 inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6' : 'w-2 opacity-40 hover:opacity-75'
                  }`}
                  style={{ backgroundColor: 'var(--accent-main)' }}
                />
              </button>
            );
          })}
        </div>

        <span
          className="hidden sm:inline text-xs whitespace-nowrap shrink-0 tabular-nums theme-transition"
          style={{ color: 'var(--text-muted)' }}
        >
          {isPaused ? 'التبديل متوقف' : 'يتبدل كل 8 ثوانٍ'}
        </span>
      </div>
    </section>
  );
}

import { PeriodProgress, formatPercentage } from '../utils/countdown';

interface HijriProgressBarProps {
  progress: PeriodProgress;
}

export function HijriProgressBar({ progress }: HijriProgressBarProps) {
  const remainingScale = Math.max(0, Math.min(1, progress.remainingPercent / 100));
  const remainingLabel = formatPercentage(progress.remainingPercent, 1);

  return (
    <section
      id="progress"
      aria-label="نسبة الوقت المتبقي من العام الهجري حتى رمضان"
      className="scroll-mt-4 pt-6 mt-6 sm:pt-7 sm:mt-7 border-t space-y-3.5 theme-transition"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium theme-transition" style={{ color: 'var(--text-secondary)' }}>
          الوقت المتبقي من العام الهجري حتى رمضان
        </span>
        <div className="flex items-baseline gap-2" data-testid="progress-percentage">
          <span
            dir="ltr"
            className="text-lg sm:text-xl font-bold tabular-nums theme-transition"
            style={{ fontFamily: 'var(--font-digital)', color: 'var(--digit-color)' }}
          >
            {remainingLabel}
          </span>
          <span className="text-xs sm:text-sm theme-transition" style={{ color: 'var(--text-muted)' }}>
            متبقية
          </span>
        </div>
      </div>

      {/* Horizontal glowing bar: shrinks automatically as Ramadan draws nearer */}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Number(progress.remainingPercent.toFixed(1))}
        aria-label={`متبقي ${remainingLabel} من الفترة الممتدة من 16 جوان 2026 إلى 8 فيفري 2027`}
        className="relative h-3 sm:h-3.5 w-full rounded-full overflow-hidden border theme-transition"
        style={{ backgroundColor: 'var(--track-bg)', borderColor: 'var(--border-subtle)' }}
      >
        <div
          data-testid="progress-bar-fill"
          className="progress-glow-fill h-full w-full rounded-full origin-right"
          style={{
            transform: `scaleX(${remainingScale})`,
          }}
        />
      </div>

      {/* Unboxed date timeline metadata */}
      <div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-center sm:text-start text-xs sm:text-sm tabular-nums theme-transition"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>بداية العام: 16 جوان 2026</span>
        <span style={{ color: 'var(--text-secondary)' }}>
          {progress.isArrived
            ? 'حلّ شهر رمضان المبارك 1448 هـ'
            : progress.isBeforeStart
              ? `متبقي ${progress.totalDays} يوماً على رمضان`
              : `انقضى ${progress.elapsedDays} يوماً · متبقي ${progress.remainingDays} يوماً`}
        </span>
        <span>رمضان 1448 هـ: 8 فيفري 2027</span>
      </div>
    </section>
  );
}

import { CountdownBreakdown, formatTwoDigits } from '../utils/countdown';

interface CountdownDisplayProps {
  countdown: CountdownBreakdown;
}

interface UnitItem {
  key: keyof Pick<CountdownBreakdown, 'years' | 'months' | 'days' | 'hours' | 'minutes' | 'seconds'>;
  label: string;
}

const COUNTDOWN_UNITS: UnitItem[] = [
  { key: 'years', label: 'سنة' },
  { key: 'months', label: 'شهر' },
  { key: 'days', label: 'يوم' },
  { key: 'hours', label: 'ساعة' },
  { key: 'minutes', label: 'دقيقة' },
  { key: 'seconds', label: 'ثانية' },
];

export function CountdownDisplay({ countdown }: CountdownDisplayProps) {
  if (countdown.isArrived) {
    return (
      <div
        className="py-10 text-center space-y-3"
        role="status"
        aria-live="polite"
      >
        <p
          className="text-3xl sm:text-5xl font-bold theme-transition"
          style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--digit-color)' }}
        >
          رمضان مبارك كريم
        </p>
        <p className="text-base sm:text-lg theme-transition" style={{ color: 'var(--text-secondary)' }}>
          تقبّل الله منا ومنكم الصيام والقيام وصالح الأعمال في رحاب مسجد أبو عبيدة بن الجراح.
        </p>
      </div>
    );
  }

  return (
    <div
      id="countdown"
      role="timer"
      aria-live="off"
      aria-label="العد التنازلي لشهر رمضان المبارك 1448 هـ"
      className="scroll-mt-4 grid grid-cols-3 md:grid-cols-6"
    >
      {COUNTDOWN_UNITS.map((unit, index) => {
        const value = formatTwoDigits(countdown[unit.key]);
        const showDesktopDivider = index < COUNTDOWN_UNITS.length - 1;
        const showMobileDivider = index % 3 !== 2;
        const showMobileRowDivider = index < 3;

        return (
          <div
            key={unit.key}
            data-testid={`countdown-${unit.key}`}
            className={`flex flex-col items-center justify-center px-1.5 sm:px-3 py-3.5 md:py-2 theme-transition ${
              showMobileDivider ? 'border-l' : 'border-l-0'
            } ${showMobileRowDivider ? 'border-b md:border-b-0' : ''} ${
              showDesktopDivider ? 'md:border-l' : 'md:border-l-0'
            }`}
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span
              dir="ltr"
              className="digital-gold block font-bold tracking-[0.06em] leading-none text-[2rem] sm:text-5xl lg:text-[3.5rem] select-none"
            >
              {value}
            </span>
            <span
              className="mt-2 sm:mt-3 text-xs sm:text-base font-medium tracking-wide theme-transition"
              style={{ color: 'var(--text-secondary)' }}
            >
              {unit.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

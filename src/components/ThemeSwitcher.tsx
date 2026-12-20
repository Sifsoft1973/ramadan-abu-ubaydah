import { Palette } from 'lucide-react';
import { THEMES, ThemeId } from '../data/themes';

interface ThemeSwitcherProps {
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

export function ThemeSwitcher({ activeTheme, onSelectTheme }: ThemeSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="المظهر: تبديل ألوان الصفحة"
      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full shrink-0 theme-transition"
      style={{
        backgroundColor: 'var(--switcher-bg)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <span
        className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold whitespace-nowrap select-none theme-transition"
        style={{
          color: 'var(--accent-bright)',
          fontFamily: 'var(--font-sans-ar)',
        }}
      >
        <Palette
          className="w-3.5 h-3.5 shrink-0 theme-transition"
          style={{ color: 'var(--accent-main)' }}
          aria-hidden="true"
        />
        <span>المظهر:</span>
      </span>

      <span
        aria-hidden="true"
        className="w-px h-3.5 shrink-0 theme-transition"
        style={{ backgroundColor: 'var(--border-subtle)' }}
      />

      <div className="inline-flex items-center gap-2.5 sm:gap-2">
        {THEMES.map((theme) => {
          const isActive = theme.id === activeTheme;
          return (
            <button
              key={theme.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={`ثيم ${theme.label}`}
              title={theme.label}
              data-theme-option={theme.id}
              onClick={() => onSelectTheme(theme.id)}
              className={`group relative w-5 h-5 sm:w-[18px] sm:h-[18px] rounded-full transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isActive
                  ? 'scale-110 ring-2 ring-white shadow-[0_0_0_1px_rgba(0,0,0,0.45),0_0_12px_rgba(255,255,255,0.55)]'
                  : 'opacity-85 hover:opacity-100 hover:scale-110 ring-1 ring-black/25'
              }`}
              style={{ background: theme.swatchBackground }}
            >
              {/* Instant styled tooltip positioned beneath the dot so it is never clipped at the top edge */}
              <span
                role="tooltip"
                aria-hidden="true"
                className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-50 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap opacity-0 translate-y-[-2px] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 shadow-lg backdrop-blur-md"
                style={{
                  backgroundColor: 'var(--header-bg)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                  fontFamily: 'var(--font-sans-ar)',
                }}
              >
                {theme.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

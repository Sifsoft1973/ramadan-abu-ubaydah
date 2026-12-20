export type ThemeId = 'emerald' | 'midnight' | 'lantern' | 'dawn' | 'daylight';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatchBackground: string;
  dotColor: string;
}

export const THEME_STORAGE_KEY = 'abu-ubaydah-theme';
export const DEFAULT_THEME_ID: ThemeId = 'emerald';

export const THEMES: ThemeOption[] = [
  {
    id: 'emerald',
    label: 'زمردي ذهبي',
    swatchBackground: 'linear-gradient(135deg, #064e3b 0%, #e8c15a 100%)',
    dotColor: '#e8c15a',
  },
  {
    id: 'midnight',
    label: 'أزرق ليلي',
    swatchBackground: 'linear-gradient(135deg, #0c2d5e 0%, #7dd3fc 100%)',
    dotColor: '#38bdf8',
  },
  {
    id: 'lantern',
    label: 'فوانيس دافئة',
    swatchBackground: 'linear-gradient(135deg, #431a08 0%, #fb923c 100%)',
    dotColor: '#f59e0b',
  },
  {
    id: 'dawn',
    label: 'سكينة الفجر',
    swatchBackground: 'linear-gradient(135deg, #3b1764 0%, #f3e8ff 100%)',
    dotColor: '#c084fc',
  },
  {
    id: 'daylight',
    label: 'نهاري مشرق',
    swatchBackground: 'linear-gradient(135deg, #f8f4ea 0%, #047857 100%)',
    dotColor: '#f5f0e2',
  },
];

export function isValidThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEMES.some((theme) => theme.id === value);
}

export function resolveInitialTheme(storedValue: string | null | undefined): ThemeId {
  return isValidThemeId(storedValue) ? storedValue : DEFAULT_THEME_ID;
}

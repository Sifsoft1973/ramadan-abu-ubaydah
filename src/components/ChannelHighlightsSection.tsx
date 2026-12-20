import { ArrowUpLeft } from 'lucide-react';
import { GeometricDivider } from './IslamicEmblems';

interface ChannelHighlightsSectionProps {
  channelUrl: string;
}

interface HighlightCard {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    id: 'repentance-story',
    title: 'زنى أربع مرات… وسأل عن التوبة',
    description: 'رسالة أمل حول سعة رحمة الله وقبول التوبة الصادقة مهما عظم الذنب.',
    thumbnailUrl: 'https://i.ytimg.com/vi/dnqy5woSpGI/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/shorts/dnqy5woSpGI',
  },
  {
    id: 'silver-cup-story',
    title: 'كأسٌ من الفضة اختفى… فنزلت بسببه آية من القرآن!',
    description: 'قصة موثقة من صحيح البخاري حول حفظ حقوق الناس بالشهادة واليمين.',
    thumbnailUrl: 'https://i.ytimg.com/vi/_TwCXbyRIMg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/shorts/_TwCXbyRIMg',
  },
];

function YouTubePlayIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

export function ChannelHighlightsSection({ channelUrl }: ChannelHighlightsSectionProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="pt-2 space-y-6"
    >
      <div className="space-y-2.5 text-center">
        <GeometricDivider />
        <h2
          id="highlights-heading"
          className="text-2xl sm:text-[1.75rem] font-bold leading-snug text-balance theme-transition"
          style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
        >
          إضاءات إيمانية{' '}
          <span
            aria-hidden="true"
            className="mx-1.5 opacity-70 theme-transition"
            style={{ color: 'var(--accent-main)' }}
          >
            •
          </span>{' '}
          <span
            className="theme-transition"
            style={{ color: 'var(--accent-bright)' }}
          >
            من قناة حقائق الدينية
          </span>
        </h2>
      </div>

      {/* Responsive 2-column grid (RTL: first item renders right, second renders left; stacks on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {HIGHLIGHTS.map((item) => (
          <a
            key={item.id}
            href={item.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group highlight-card glass-panel-soft rounded-2xl overflow-hidden flex flex-col text-start transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2"
          >
            {/* Thumbnail frame with translucent YouTube play overlay */}
            <div
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden border-b theme-transition"
              style={{
                backgroundColor: 'var(--track-bg)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Subtle gradient scrim for crisp contrast under the translucent play button */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10 transition-opacity duration-300 group-hover:opacity-85"
              />

              {/* Centered translucent YouTube play button */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-11 rounded-xl bg-black/55 group-hover:bg-[#FF0000]/92 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-white drop-shadow-sm translate-x-[-1px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Card Copy */}
            <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <h3
                  className="text-lg sm:text-[1.2rem] font-bold leading-snug theme-transition"
                  style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>

                <p
                  className="text-sm leading-relaxed theme-transition"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>
              </div>

              <span
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold theme-transition"
                style={{ color: 'var(--accent-bright)' }}
              >
                <span>مشاهدة الفيديو</span>
                <ArrowUpLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Bottom CTA Button */}
      <div className="flex justify-center pt-1">
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 rounded-xl text-sm font-bold border transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2"
          style={{
            backgroundColor: 'var(--control-bg)',
            borderColor: 'var(--border-strong)',
            color: 'var(--accent-bright)',
            boxShadow: '0 10px 28px -14px rgba(var(--glow-rgb), 0.45)',
          }}
        >
          <YouTubePlayIcon className="w-5 h-5 text-[#FF0000] shrink-0" />
          <span>زيارة قناة حقائق الدينية للمزيد من القصص</span>
        </a>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { buildShareLinks } from '../utils/countdown';

interface ShareSectionProps {
  remainingDays: number;
  isArrived: boolean;
}

type ShareFeedback = 'idle' | 'shared' | 'copied' | 'error';

export function ShareSection({ remainingDays, isArrived }: ShareSectionProps) {
  const [pageUrl, setPageUrl] = useState('https://abu-ubaydah-ramadan.pages.dev/');
  const [feedback, setFeedback] = useState<ShareFeedback>('idle');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.href) {
      setPageUrl(window.location.href);
    }
  }, []);

  useEffect(() => {
    if (feedback === 'idle') {
      return;
    }
    const timer = window.setTimeout(() => setFeedback('idle'), 3200);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const shareMessage = isArrived
    ? 'رمضان مبارك كريم من مسجد أبو عبيدة بن الجراح! تقبّل الله منا ومنكم صالح الأعمال.'
    : `مسجد أبو عبيدة بن الجراح | بقي ${remainingDays} يوماً على شهر رمضان المبارك 1448 هـ (الاثنين 8 فيفري 2027). تابع العد التنازلي مباشرة:`;

  const { whatsappUrl, facebookUrl } = buildShareLinks(pageUrl, shareMessage);

  const copyLinkToClipboard = async () => {
    const textToCopy = `${shareMessage}\n${pageUrl}`;
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = textToCopy;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    setFeedback(copied ? 'copied' : 'error');
  };

  const handleSmartShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'مسجد أبو عبيدة بن الجراح – العد التنازلي لرمضان 1448 هـ',
          text: shareMessage,
          url: pageUrl,
        });
        setFeedback('shared');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyLinkToClipboard();
  };

  return (
    <section
      id="share"
      aria-label="مشاركة صفحة العد التنازلي"
      className="scroll-mt-4 text-center space-y-5 pt-2"
    >
      <div className="space-y-1.5">
        <h2
          className="text-xl sm:text-2xl font-bold theme-transition"
          style={{ fontFamily: 'var(--font-serif-ar)', color: 'var(--text-primary)' }}
        >
          شارك الأجر وذكّر الأحبة بقرب رمضان
        </h2>
        <p className="text-sm theme-transition" style={{ color: 'var(--text-muted)' }}>
          شارك العد التنازلي مباشرة عبر هاتفك أو عبر واتساب وفيسبوك
        </p>
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2.5 sm:gap-3">
        {/* Primary Smart Share button */}
        <button
          type="button"
          onClick={handleSmartShare}
          className="col-span-2 sm:col-span-1 min-h-[48px] sm:min-h-[46px] px-7 py-2.5 inline-flex items-center justify-center gap-2.5 rounded-xl font-bold text-sm hover:brightness-105 active:scale-[0.98] theme-transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2"
          style={{
            background: 'var(--primary-btn-bg)',
            color: 'var(--primary-btn-text)',
            boxShadow: 'var(--primary-btn-shadow)',
          }}
        >
          <Share2 className="w-4 h-4 shrink-0" />
          <span>مشاركة العد التنازلي</span>
        </button>

        {/* WhatsApp Share */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] px-4 sm:px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium text-[#e6f4ed] bg-[#0a4a35] border border-[#10b981]/45 hover:bg-[#0d5e43] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#6ee7b7] shrink-0" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.08L2 22l5.06-1.56A9.93 9.93 0 1 0 12.04 2zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3 .93.95-2.92-.2-.31a8.2 8.2 0 1 1 6.73 3.63zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.54.06a6.77 6.77 0 0 1-3.36-2.93c-.25-.44.25-.41.72-1.35.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.19 3.7 1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.29z" />
          </svg>
          <span>واتساب</span>
        </a>

        {/* Facebook Share */}
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] px-4 sm:px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium text-[#eff6ff] bg-[#163a5f] border border-[#60a5fa]/40 hover:bg-[#1d4b7a] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7dd3fc]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#93c5fd] shrink-0" aria-hidden="true">
            <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
          </svg>
          <span>فيسبوك</span>
        </a>

        {/* Direct Copy Link */}
        <button
          type="button"
          onClick={copyLinkToClipboard}
          className="col-span-2 sm:col-span-1 min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium border theme-transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2"
          style={{
            backgroundColor: 'var(--control-bg)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          {feedback === 'copied' ? (
            <Check className="w-4 h-4 text-[#10b981] shrink-0" />
          ) : (
            <Copy className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback === 'copied' ? 'تم النسخ' : 'نسخ الرابط'}</span>
        </button>
      </div>

      {/* Live status feedback */}
      <div className="min-h-[24px] flex flex-col items-center gap-2" role="status" aria-live="polite">
        {feedback === 'copied' && (
          <p className="text-sm font-medium text-[#10b981]">
            تم نسخ الرابط والرسالة بنجاح، يمكنك لصقها ومشاركتها الآن.
          </p>
        )}
        {feedback === 'shared' && (
          <p className="text-sm font-medium" style={{ color: 'var(--accent-main)' }}>
            جزاك الله خيراً على مشاركة التذكير بشهر رمضان المبارك.
          </p>
        )}
        {feedback === 'error' && (
          <div className="w-full max-w-md space-y-2">
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              اضغط على الرابط أدناه لنسخه ومشاركته مباشرة:
            </p>
            <input
              type="text"
              readOnly
              dir="ltr"
              value={pageUrl}
              aria-label="رابط صفحة العد التنازلي"
              onFocus={(e) => e.currentTarget.select()}
              className="w-full px-3.5 py-2 text-xs sm:text-sm text-center rounded-lg border focus-visible:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: 'var(--control-bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

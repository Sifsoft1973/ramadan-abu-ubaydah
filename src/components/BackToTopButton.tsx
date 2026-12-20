import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SCROLL_THRESHOLD_PX = 200;

export function BackToTopButton() {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const backToTopBtn = buttonRef.current;
    if (!backToTopBtn || typeof backToTopBtn.animate !== 'function') {
      return;
    }

    const animation = backToTopBtn.animate(
      [
        {
          transform: 'scale(1)',
          boxShadow: '0 0 10px rgba(245, 185, 66, 0.5)',
          borderColor: 'rgba(245, 185, 66, 0.6)',
        },
        {
          transform: 'scale(1.22)',
          boxShadow: '0 0 28px rgba(245, 185, 66, 1), 0 0 50px rgba(245, 185, 66, 0.8)',
          borderColor: '#ffffff',
          offset: 0.15,
        },
        {
          transform: 'scale(1.05)',
          boxShadow: '0 0 12px rgba(245, 185, 66, 0.6)',
          offset: 0.3,
        },
        {
          transform: 'scale(1.25)',
          boxShadow: '0 0 35px rgba(245, 185, 66, 1), 0 0 60px rgba(245, 185, 66, 0.9)',
          borderColor: '#f5b942',
          offset: 0.45,
        },
        {
          transform: 'scale(1)',
          boxShadow: '0 0 10px rgba(245, 185, 66, 0.5)',
          borderColor: 'rgba(245, 185, 66, 0.6)',
          offset: 1,
        },
      ],
      {
        duration: 1500,
        iterations: Infinity,
        easing: 'ease-in-out',
      }
    );

    return () => {
      animation.cancel();
    };
  }, []);

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      ref={buttonRef}
      id="back-to-top"
      type="button"
      onClick={handleBackToTop}
      aria-label="الرجوع إلى أعلى الصفحة"
      title="الرجوع إلى أعلى الصفحة"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`back-to-top fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full inline-flex items-center justify-center backdrop-blur-xl border transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
        isVisible
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
      style={{
        backgroundColor: 'var(--floating-btn-bg)',
        color: 'var(--accent-bright)',
      }}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

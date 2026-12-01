import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

interface SectionMark {
  id: string;
  label: string;
}

interface BottomScrollbarProps {
  sections: SectionMark[];
  activeStage: number;
}

export function BottomScrollbar({ sections, activeStage }: BottomScrollbarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const syncProgress = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        setProgress(ratio);
      });
    };

    syncProgress();
    window.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncProgress);
      window.removeEventListener('resize', syncProgress);
    };
  }, []);

  const scrubToClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
    setProgress(ratio);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    const handleMove = (e: PointerEvent) => {
      scrubToClientX(e.clientX);
    };
    const handleUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      document.documentElement.style.scrollBehavior = prevBehavior;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isDragging, scrubToClientX]);

  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    scrubToClientX(e.clientX);
  };

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const percent = Math.round(progress * 100);

  return (
    <aside className="sky-scrollbar-dock" aria-label="Page scrollbar">
      <div className="sky-scrollbar-labels font-mono-tech">
        <div className="sky-scrollbar-sections">
          {sections.map((section, idx) => (
            <button
              key={section.id}
              type="button"
              onClick={() => jumpToSection(section.id)}
              className={
                activeStage === idx
                  ? 'sky-scrollbar-link sky-scrollbar-link-active'
                  : 'sky-scrollbar-link'
              }
            >
              {section.label}
            </button>
          ))}
        </div>
        <span className="sky-scrollbar-pct">{percent}%</span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Scroll position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        onPointerDown={handleTrackPointerDown}
        onKeyDown={(e) => {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            window.scrollBy({ top: maxScroll * 0.08, behavior: 'smooth' });
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            window.scrollBy({ top: -maxScroll * 0.08, behavior: 'smooth' });
          }
        }}
        className={isDragging ? 'sky-scrollbar-hit sky-scrollbar-dragging' : 'sky-scrollbar-hit'}
      >
        <div className="sky-scrollbar-track">
          <div className="sky-scrollbar-fill" style={{ width: `${progress * 100}%` }} />
          <div className="sky-scrollbar-thumb" style={{ left: `${progress * 100}%` }} />
        </div>
      </div>
    </aside>
  );
}

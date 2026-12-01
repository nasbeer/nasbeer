import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Horizontal carousel built on native scroll-snap: swipe on touch, drag with a mouse,
 * arrow buttons, dots and keyboard arrows. Hidden children (display:none) are skipped.
 * `resetKey` scrolls back to the start when the content changes (e.g. a filter).
 */
export default function Carousel({ children, label, className = '', resetKey }: { children: ReactNode; label: string; className?: string; resetKey?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ i: 0, n: 0, start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const items = useCallback(() => Array.from(track.current?.children ?? []).filter((el) => (el as HTMLElement).offsetParent !== null) as HTMLElement[], []);

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const els = items();
    const left = t.scrollLeft;
    let i = 0;
    const pad = parseFloat(getComputedStyle(t).paddingLeft);
    els.forEach((el, k) => { if (el.offsetLeft - pad <= left + 8) i = k; });
    const end = left + t.clientWidth >= t.scrollWidth - 4;
    // the last slides can't reach the left edge, so treat "scrolled to the end" as the last slide
    setPos({ i: end && left > 4 ? els.length - 1 : i, n: els.length, start: left <= 4, end });
  }, [items]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    measure();
    t.addEventListener('scroll', measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    return () => { t.removeEventListener('scroll', measure); ro.disconnect(); };
  }, [measure]);

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    requestAnimationFrame(measure);
  }, [resetKey, measure]);

  const goTo = (k: number) => {
    const t = track.current;
    const el = items()[Math.max(0, Math.min(k, items().length - 1))];
    if (!t || !el) return;
    const pad = parseFloat(getComputedStyle(t).paddingLeft);
    t.scrollTo({ left: el.offsetLeft - pad, behavior: REDUCED ? 'auto' : 'smooth' });
  };
  const step = (d: number) => {
    // move by one "page" of fully visible slides
    const t = track.current;
    const els = items();
    if (!t || !els.length) return;
    const per = Math.max(1, Math.floor(t.clientWidth / (els[0].offsetWidth + 16)));
    goTo(pos.i + d * per);
  };

  // mouse drag (touch uses native scrolling)
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; t.classList.add('dragging'); t.setPointerCapture(e.pointerId); }
    if (d.moved) t.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    const t = track.current;
    drag.current = null;
    if (!t || !d?.moved) return;
    t.classList.remove('dragging');
    // snap to the nearest slide after a drag
    requestAnimationFrame(() => { measure(); goTo(Math.round(t.scrollLeft / Math.max(1, (items()[0]?.offsetWidth ?? 1) + 16))); });
    // swallow the click that ends a drag so cards don't open
    const stop = (ev: Event) => { ev.stopPropagation(); ev.preventDefault(); };
    t.addEventListener('click', stop, { capture: true, once: true });
    window.setTimeout(() => t.removeEventListener('click', stop, { capture: true }), 0);
  };

  return (
    <div className={`car ${className}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        className="car-track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {children}
      </div>
      {pos.n > 1 && (
        <div className="car-ctrl">
          <div className="car-dots" role="tablist" aria-label={`${label} slides`}>
            {Array.from({ length: pos.n }, (_, k) => (
              <button type="button" role="tab" key={k} aria-selected={k === pos.i} aria-label={`Go to slide ${k + 1}`} onClick={() => goTo(k)} />
            ))}
          </div>
          <span className="car-count">{String(pos.i + 1).padStart(2, '0')} / {String(pos.n).padStart(2, '0')}</span>
          <div className="car-arrows">
            <button type="button" aria-label="Previous" disabled={pos.start} onClick={() => step(-1)}><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Next" disabled={pos.end} onClick={() => step(1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

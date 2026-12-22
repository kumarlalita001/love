import { useEffect, useRef, useState } from 'react';
import { Heart, X, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function Lightbox({ photos, index, onClose, onNavigate }) {
  const photo = photos[index];
  const [burst, setBurst] = useState([]);
  const touchStartX = useRef(null);
  const burstId = useRef(0);

  const next = () => onNavigate((index + 1) % photos.length);
  const prev = () => onNavigate((index - 1 + photos.length) % photos.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  if (!photo) return null;

  const burstHeart = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newHearts = Array.from({ length: 7 }, (_, i) => ({
      id: burstId.current++,
      x,
      y,
      dx: Math.cos((i / 7) * Math.PI * 2 + Math.random()) * 80,
      scale: 1 + Math.random() * 1.3,
    }));
    setBurst((b) => [...b, ...newHearts]);
    window.setTimeout(
      () => setBurst((b) => b.filter((h) => !newHearts.some((n) => n.id === h.id))),
      1000
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-plum-950/95 backdrop-blur-2xl animate-pop-in"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
        touchStartX.current = null;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between px-4 pt-5 pb-2">
        <span className="font-body text-xs tracking-widest text-blush-200/80">
          {index + 1} of {photos.length}
        </span>
        <button
          onClick={onClose}
          aria-label="Close"
          className="rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 active:scale-90"
        >
          <X size={20} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-3 select-none" onClick={burstHeart}>
        <img
          key={photo.id}
          src={photo.url}
          alt={photo.caption}
          className="pointer-events-none max-h-[62vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_0_70px_rgba(244,63,110,0.4)] ring-1 ring-white/25 animate-pop-in"
          draggable={false}
        />
        {burst.map((h) => (
          <Heart
            key={h.id}
            size={22}
            fill="currentColor"
            strokeWidth={0}
            className="pointer-events-none absolute z-10 text-blush-400 animate-heart-burst"
            style={{
              left: h.x - 11,
              top: h.y - 11,
              '--dx': `${h.dx}px`,
              '--s': h.scale,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none px-6 pb-2 text-center">
        <p className="mx-auto flex w-fit max-w-full items-start gap-2 rounded-2xl bg-white/10 px-4 py-2.5 font-display text-lg italic leading-snug text-blush-100 ring-1 ring-white/20 backdrop-blur-md">
          <Quote size={14} className="mt-1 shrink-0 text-blush-400" />
          {photo.caption}
        </p>
      </div>

      <div className="flex items-center justify-center gap-5 pb-10 pt-4">
        <button
          onClick={prev}
          aria-label="Previous photo"
          className="rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-90"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="flex max-w-[50vw] items-center gap-1.5 overflow-hidden">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => onNavigate(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-1.5 shrink-0 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-blush-400' : 'w-1.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next photo"
          className="rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-90"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

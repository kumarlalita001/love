import { useEffect, useState } from 'react';
import { Heart, ChevronDown } from 'lucide-react';

export function Hero({ onOpen, totalPhotos }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(onOpen, 700);
    return () => window.clearTimeout(t);
  }, [leaving, onOpen]);

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-plum-950 via-plum-900 to-plum-950 transition-all duration-700 ${
        leaving ? 'pointer-events-none -translate-y-full opacity-0' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[130vw] w-[130vw] -translate-x-1/2 -translate-y-1/2 animate-glow-rotate opacity-30"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0%, rgba(244,63,110,0.35) 12%, transparent 25%, transparent 55%, rgba(238,192,122,0.25) 68%, transparent 80%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      <p className="relative z-10 animate-fade-up font-body text-[11px] uppercase tracking-[0.45em] text-gold-300/90">
        A little world, made for you
      </p>

      <h1 className="relative z-10 mt-6 animate-fade-up px-8 text-center font-display text-4xl italic leading-[1.25] text-cream-50 [animation-delay:200ms]">
        Every picture tells you
        <br />
        <span className="bg-gradient-to-r from-gold-300 via-blush-300 to-gold-300 bg-clip-text text-transparent">
          how much I love you
        </span>
      </h1>

      <div className="relative z-10 mt-2 flex items-center gap-3 animate-fade-up [animation-delay:300ms]">
        <span className="h-px w-10 animate-shimmer-line bg-gradient-to-r from-transparent to-gold-300/70" />
        <Heart size={13} className="text-blush-400" fill="currentColor" strokeWidth={0} />
        <span className="h-px w-10 animate-shimmer-line bg-gradient-to-l from-transparent to-gold-300/70" />
      </div>

      <button
        onClick={() => setLeaving(true)}
        aria-label="Open the gallery"
        className="group relative z-10 mt-12 animate-fade-up [animation-delay:400ms]"
      >
        <span className="absolute inset-0 animate-pulse-soft rounded-full bg-blush-500/30 blur-2xl" />
        <Heart
          size={110}
          fill="currentColor"
          strokeWidth={0}
          className="relative animate-beat text-blush-500 drop-shadow-[0_0_28px_rgba(244,63,110,0.65)] transition-transform duration-300 group-active:scale-90"
        />
      </button>

      <p className="relative z-10 mt-9 animate-fade-up font-body text-sm tracking-wide text-blush-200/75 [animation-delay:600ms]">
        {totalPhotos > 0
          ? `${totalPhotos} memories waiting inside`
          : 'Loading our story...'}
      </p>

      <div className="absolute bottom-10 z-10 animate-fade-up [animation-delay:800ms]">
        <ChevronDown size={22} className="animate-bounce text-blush-300/60" />
      </div>
    </div>
  );
}

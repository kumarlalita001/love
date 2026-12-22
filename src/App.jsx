import { useCallback, useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { FloatingHearts } from '@/components/FloatingHearts';
import { Hero } from '@/components/Hero';
import { GalleryGrid } from '@/components/GalleryGrid';
import { Lightbox } from '@/components/Lightbox';
import { galleryPhotos } from '@/data/photos';

const HEARTS_KEY = 'love-hearts-count';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hearts, setHearts] = useState(() => {
    const saved = localStorage.getItem(HEARTS_KEY);
    return saved ? Number(saved) : 0;
  });
  const [justSent, setJustSent] = useState(false);

  const tapHeart = useCallback(() => {
    setHearts((h) => {
      const next = h + 1;
      localStorage.setItem(HEARTS_KEY, String(next));
      return next;
    });
    setJustSent(true);
    window.setTimeout(() => setJustSent(false), 1200);
  }, []);

  return (
    <div className="relative min-h-dvh bg-plum-950 font-body text-cream-50">
      <FloatingHearts />

      <header className="relative z-10 mx-4 mt-6 rounded-3xl bg-white/8 px-5 pb-6 pt-8 text-center shadow-[0_4px_30px_rgba(0,0,0,0.3)] ring-1 ring-white/15 backdrop-blur-xl">
        <div className="flex items-center justify-center gap-2">
          <MailOpen size={14} className="text-gold-300/80" />
          <p className="font-body text-[11px] uppercase tracking-[0.4em] text-gold-300/90">
            Our little universe
          </p>
        </div>
        <h1 className="mt-3 font-display text-3xl italic text-cream-50">
          You &amp; Me,{' '}
          <span className="bg-gradient-to-r from-blush-300 via-blush-400 to-blush-300 bg-clip-text text-transparent">
            Forever
          </span>
        </h1>
        <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/20">
          <Heart
            size={13}
            fill="currentColor"
            strokeWidth={0}
            className={`text-blush-400 ${justSent ? 'animate-beat' : 'animate-pulse-soft'}`}
          />
          <span className="text-xs tracking-wide text-blush-200/90">
            {hearts === 1 ? '1 heart sent' : `${hearts.toLocaleString()} hearts sent`}
          </span>
        </div>
        <div className="mx-auto mt-5 h-px w-24 animate-shimmer-line bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
      </header>

      <main className="relative z-10 pb-8">
        <GalleryGrid photos={galleryPhotos} onOpen={setLightboxIndex} />
      </main>

      <footer className="relative z-10 pb-10 pt-4 text-center">
        <button
          onClick={tapHeart}
          className="group relative mx-auto flex flex-col items-center gap-2 rounded-3xl bg-white/8 px-10 py-6 ring-1 ring-white/15 shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl"
        >
          <span className="absolute -inset-4 animate-pulse-soft rounded-full bg-blush-500/20 blur-xl" />
          <Heart
            size={46}
            fill="currentColor"
            strokeWidth={0}
            className={`relative text-blush-500 drop-shadow-[0_0_16px_rgba(244,63,110,0.55)] transition-transform duration-200 group-active:scale-75 ${
              justSent ? 'animate-beat' : ''
            }`}
          />
          <span className="text-[11px] uppercase tracking-[0.3em] text-blush-300/75">
            Tap to send love
          </span>
        </button>
        <p className="mt-7 font-display text-sm italic text-blush-200/50">
          Made with all my heart, for all of yours
        </p>
      </footer>

      {lightboxIndex !== null && (
        <Lightbox
          photos={galleryPhotos}
          index={lightboxIndex}
          onNavigate={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      {!entered && (
        <Hero totalPhotos={galleryPhotos.length} onOpen={() => setEntered(true)} />
      )}
    </div>
  );
}

import { Heart } from 'lucide-react';

export function GalleryGrid({ photos, onOpen }) {
  return (
    <div className="columns-2 gap-3 px-3 [column-fill:_balance]">
      {photos.map((photo, i) => (
        <button
          key={photo.id}
          onClick={() => onOpen(i)}
          className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white/8 p-1.5 ring-1 ring-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500 hover:bg-white/12 hover:ring-blush-400/40 hover:shadow-[0_10px_40px_rgba(244,63,110,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 animate-fade-up"
          style={{ animationDelay: `${Math.min(i * 45, 900)}ms` }}
        >
          <img
            src={photo.url}
            alt={photo.caption}
            loading={i < 6 ? 'eager' : 'lazy'}
            className="w-full rounded-xl object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-1.5 rounded-xl bg-gradient-to-t from-plum-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 rounded-xl bg-white/10 px-3 py-2 text-left font-display text-[11px] italic leading-snug text-blush-50 opacity-0 backdrop-blur-md ring-1 ring-white/20 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {photo.caption}
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/10 p-1.5 text-blush-200 opacity-0 ring-1 ring-white/20 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            <Heart size={13} fill="currentColor" strokeWidth={0} />
          </span>
        </button>
      ))}
    </div>
  );
}

import { useMemo } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

export function FloatingHearts({ count = 20 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 9 + Math.random() * 16,
        delay: Math.random() * 14,
        duration: 12 + Math.random() * 12,
        drift: (Math.random() - 0.5) * 90,
        opacity: 0.2 + Math.random() * 0.5,
        icon: ['heart', 'star', 'sparkle'][Math.floor(Math.random() * 3)],
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute -top-10 animate-fall text-blush-300"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--x': `${p.drift}px`,
            '--r': `${(Math.random() - 0.5) * 260}deg`,
            '--o': p.opacity,
          }}
        >
          {p.icon === 'heart' && <Heart size={p.size} fill="currentColor" strokeWidth={0} />}
          {p.icon === 'star' && <Star size={p.size} fill="currentColor" strokeWidth={0} />}
          {p.icon === 'sparkle' && <Sparkles size={p.size} />}
        </div>
      ))}
    </div>
  );
}

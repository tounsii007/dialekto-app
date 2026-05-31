import { useRef, type ReactNode, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  color?: string;
  intensity?: number; // 0..1
  size?: number; // px Radius
  borderGlow?: boolean;
  className?: string;
}

/**
 * Cursor-following spotlight effect like Vercel/Linear cards.
 * Smooth radial gradient that tracks the cursor inside the card.
 */
export function SpotlightCard({
  children,
  color = '#a78bfa',
  intensity = 0.18,
  size = 400,
  borderGlow = true,
  className,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    el.style.setProperty('--spot-opacity', '1');
  }
  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('relative isolate overflow-hidden group', className)}
      style={
        {
          '--spot-color': color,
          '--spot-size': `${size}px`,
          '--spot-intensity': intensity,
          '--spot-opacity': 0,
        } as React.CSSProperties
      }
      {...rest}
    >
      {/* Spotlight layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: 'var(--spot-opacity)',
          background:
            'radial-gradient(var(--spot-size) circle at var(--mx) var(--my), color-mix(in srgb, var(--spot-color) calc(var(--spot-intensity) * 100%), transparent), transparent 60%)',
        }}
      />
      {/* Border glow */}
      {borderGlow && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
          style={{
            opacity: 'var(--spot-opacity)',
            background:
              'radial-gradient(var(--spot-size) circle at var(--mx) var(--my), var(--spot-color), transparent 40%)',
            mask: 'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
            WebkitMaskComposite: 'xor',
            padding: '1px',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

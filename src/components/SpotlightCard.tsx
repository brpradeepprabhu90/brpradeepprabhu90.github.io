import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/usePerformance';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
  onMouseEnter,
  onMouseLeave,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    setCoords({ x: px, y: py });

    if (enableTilt && !reducedMotion) {
      const rx = ((y - rect.height / 2) / rect.height) * -4.2;
      const ry = ((x - rect.width / 2) / rect.width) * 4.2;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handleEnter = () => {
    setHovering(true);
    onMouseEnter?.();
  };

  const handleLeave = () => {
    setHovering(false);
    const el = cardRef.current;
    if (el) {
      el.style.transform = '';
    }
    onMouseLeave?.();
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        transition: hovering
          ? 'transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      className={`group/spot relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm hover:border-cyan-500/45 hover:shadow-xl hover:shadow-cyan-500/5 dark:border-[#1F2937] dark:bg-[#111827]/85 dark:hover:border-[#22D3EE]/40 dark:hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.22)] ${className}`}
    >
      {/* Dynamic cursor-tracked radial spotlight overlay */}
      <div
        aria-hidden="true"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(34, 211, 238, 0.12), rgba(16, 185, 129, 0.04) 45%, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

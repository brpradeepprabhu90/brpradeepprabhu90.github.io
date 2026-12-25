import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/usePerformance';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    // Only show subtle ambient glow on fine pointer (desktop mouse) devices
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = -400;
    let targetY = -400;
    let curX = -400;
    let curY = -400;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      el.style.transform = `translate3d(${curX - 220}px, ${curY - 220}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.09)_0%,rgba(16,185,129,0.04)_40%,transparent_70%)] opacity-80 blur-2xl dark:bg-[radial-gradient(circle,rgba(34,211,238,0.11)_0%,rgba(16,185,129,0.05)_40%,transparent_70%)] lg:block"
    />
  );
}

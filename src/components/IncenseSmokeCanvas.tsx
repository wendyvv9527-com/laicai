import { useEffect, useRef } from 'react';

interface IncenseSmokeCanvasProps {
  active: boolean;
  /** X anchor positions as fractions [0..1] of canvas width */
  sources?: number[];
  /** Y origin fraction [0..1] */
  originY?: number;
  /** Show gentle drifting golden temple embers */
  embers?: boolean;
  intensity?: number;
  tone?: 'light' | 'dark';
  className?: string;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  phase: number;
  kind: 'smoke' | 'ember';
}

export function IncenseSmokeCanvas({
  active,
  sources = [0.5],
  originY = 0.72,
  embers = true,
  intensity = 1,
  tone = 'dark',
  className = '',
}: IncenseSmokeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let tick = 0;
    const particles: SmokeParticle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnSmoke = () => {
      for (const sx of sources) {
        if (Math.random() > 0.42 * intensity) continue;
        particles.push({
          x: width * sx + (Math.random() - 0.5) * 4,
          y: height * originY,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.65 + Math.random() * 0.55) * (0.85 + intensity * 0.25),
          size: 4 + Math.random() * 6,
          alpha: 0.22 + Math.random() * 0.14,
          life: 0,
          maxLife: 130 + Math.random() * 90,
          phase: Math.random() * Math.PI * 2,
          kind: 'smoke',
        });
      }
    };

    const spawnEmber = () => {
      if (!embers || Math.random() > 0.08) return;
      particles.push({
        x: Math.random() * width,
        y: height * (0.65 + Math.random() * 0.35),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.22 + Math.random() * 0.35),
        size: 1.2 + Math.random() * 2.2,
        alpha: 0.55 + Math.random() * 0.35,
        life: 0,
        maxLife: 180 + Math.random() * 140,
        phase: Math.random() * Math.PI * 2,
        kind: 'ember',
      });
    };

    const loop = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      if (active) spawnSmoke();
      spawnEmber();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife || p.y < -80) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        if (p.kind === 'smoke') {
          p.x += p.vx + Math.sin(tick * 0.02 + p.phase + progress * 3.5) * 0.42;
          p.y += p.vy;
          const radius = p.size + progress * 38;
          const fadeIn = Math.min(progress * 6, 1);
          const fadeOut = 1 - progress;
          const a = p.alpha * fadeIn * fadeOut * fadeOut;

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          if (tone === 'light') {
            grad.addColorStop(0, `rgba(148, 122, 92, ${(a * 0.95).toFixed(4)})`);
            grad.addColorStop(0.55, `rgba(168, 146, 118, ${(a * 0.45).toFixed(4)})`);
            grad.addColorStop(1, 'rgba(168, 146, 118, 0)');
          } else {
            grad.addColorStop(0, `rgba(240, 228, 206, ${a.toFixed(4)})`);
            grad.addColorStop(0.55, `rgba(218, 200, 174, ${(a * 0.48).toFixed(4)})`);
            grad.addColorStop(1, 'rgba(218, 200, 174, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.x += p.vx + Math.sin(tick * 0.015 + p.phase) * 0.25;
          p.y += p.vy;
          const fade = Math.sin(progress * Math.PI);
          const a = p.alpha * fade;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.2);
          if (tone === 'light') {
            grad.addColorStop(0, `rgba(217, 152, 48, ${(a * 0.78).toFixed(4)})`);
            grad.addColorStop(1, 'rgba(217, 138, 42, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 222, 138, ${a.toFixed(4)})`);
            grad.addColorStop(1, 'rgba(217, 138, 42, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, sources, originY, embers, intensity, tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

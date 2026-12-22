import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export default function SnowCanvas() {
  const { snowEnabled, theme } = useApp();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!snowEnabled) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = Math.min(115, Math.max(55, Math.floor(width / 15)));
    const flakes = Array.from({ length: flakeCount }, (_, i) => {
      const depth = Math.random(); // 0 = distant, 1 = close
      return {
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.0 + depth * 3.1,
        speedY: 0.45 + depth * 1.45,
        speedX: (Math.random() - 0.5) * 0.45,
        swayAmp: 0.3 + depth * 0.85,
        swayFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.25 + depth * 0.62,
        blur: depth > 0.72,
      };
    });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let tick = 0;
    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const isLight = theme === 'light';
      const baseColor = isLight ? '110, 134, 168' : '240, 245, 255';
      const glowColor = isLight ? 'rgba(130, 155, 190, 0.35)' : 'rgba(255, 255, 255, 0.55)';

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) f.x = -12;
        if (f.x < -12) f.x = width + 12;

        const twinkle = 0.82 + 0.18 * Math.sin(tick * 0.03 + f.phase);
        const alpha = (isLight ? f.opacity * 0.72 : f.opacity) * twinkle;

        ctx.beginPath();
        if (f.blur) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          grad.addColorStop(0, `rgba(${baseColor}, ${alpha})`);
          grad.addColorStop(1, `rgba(${baseColor}, 0)`);
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${baseColor}, ${alpha})`;
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = isLight ? 2 : 5;
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [snowEnabled, theme]);

  if (!snowEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="snow-canvas"
      aria-hidden="true"
    />
  );
}

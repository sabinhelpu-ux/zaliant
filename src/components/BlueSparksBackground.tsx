import { useEffect, useRef } from "react";

// Beautiful, lightweight canvas-based blue sparks/embers background
// Uses the design token --neon-blue for color
export const BlueSparksBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      const { width, height } = canvas.parentElement?.getBoundingClientRect() || {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    const cssBlue = getComputedStyle(document.documentElement).getPropertyValue("--neon-blue").trim() || "211 100% 52%";

    type Particle = { x: number; y: number; r: number; speed: number; alpha: number; drift: number };
    const particles: Particle[] = [];
    const maxParticles = 60;

    const spawn = () => {
      const w = canvas.width;
      const h = canvas.height;
      particles.push({
        x: Math.random() * w,
        y: -Math.random() * h * 0.2,
        r: (Math.random() * 2 + 1) * dpr,
        speed: (Math.random() * 0.6 + 0.3) * dpr,
        alpha: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.2 * dpr,
      });
      if (particles.length > maxParticles) particles.shift();
    };

    for (let i = 0; i < maxParticles; i++) spawn();

    const step = () => {
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speed;
        p.x += p.drift;
        p.alpha *= 0.999; // subtle fade
        if (p.y - p.r > h || p.alpha < 0.05) {
          // recycle to the top
          particles[i] = {
            x: Math.random() * w,
            y: -p.r - Math.random() * h * 0.1,
            r: (Math.random() * 2 + 1) * dpr,
            speed: (Math.random() * 0.6 + 0.3) * dpr,
            alpha: Math.random() * 0.6 + 0.2,
            drift: (Math.random() - 0.5) * 0.2 * dpr,
          };
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        grad.addColorStop(0, `hsla(${cssBlue} / ${Math.min(1, p.alpha)})`);
        grad.addColorStop(1, `hsla(${cssBlue} / 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // occasional new sparks
      if (Math.random() < 0.5) spawn();
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
    />
  );
};

export default BlueSparksBackground;

"use client";

import { useEffect, useRef } from "react";

// Positions are stored as fractions of the viewport (0–1), so the star field
// stretches with the window instead of keeping the size it was created at.
type Star = {
  x: number;
  y: number;
  r: number;
  vx: number; // px per frame at 60fps
  vy: number;
  depth: number;
  phase: number;
  speed: number;
};

const STAR_COUNT = 220;
const GLOW_RADIUS = 14;

// Pre-render one soft glow and stamp it per star. Canvas shadowBlur on every
// star, every frame, is expensive and slows down everything drawn on top.
function makeGlowSprite() {
  const size = GLOW_RADIUS * 4;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const g = sprite.getContext("2d");
  if (!g) return null;
  const c = size / 2;
  const grad = g.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, "rgba(255,255,255,0.9)");
  grad.addColorStop(0.2, "rgba(255,255,255,0.45)");
  grad.addColorStop(0.5, "rgba(255,255,255,0.1)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return sprite;
}

export default function StarBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const sprite = makeGlowSprite();

    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1 + 0.4,
      vx: (Math.random() - 0.5) * 0.03,
      vy: (Math.random() - 0.5) * 0.03,
      depth: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
    }));

    let mouseX = width / 2;
    let mouseY = height / 2;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resize);

    let frame = 0;
    let last = performance.now();

    function draw(now: number) {
      // Scale motion by elapsed time so 120Hz screens don't run twice as fast.
      const dt = Math.min((now - last) / (1000 / 60), 3);
      last = now;

      ctx.clearRect(0, 0, width, height);

      const parallaxX = (mouseX - width / 2) * 0.04;
      const parallaxY = (mouseY - height / 2) * 0.04;

      for (const s of stars) {
        s.x += (s.vx * dt) / width;
        s.y += (s.vy * dt) / height;
        if (s.x < 0) s.x += 1;
        if (s.x > 1) s.x -= 1;
        if (s.y < 0) s.y += 1;
        if (s.y > 1) s.y -= 1;

        s.phase += s.speed * dt;
        const glow = 0.5 + Math.sin(s.phase) * 0.5;

        const x = s.x * width + parallaxX * s.depth;
        const y = s.y * height + parallaxY * s.depth;

        if (sprite && glow > 0.05) {
          const size = (s.r + GLOW_RADIUS * glow) * 2;
          ctx.globalAlpha = 0.6 * glow;
          ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.5 + glow * 0.5})`;
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}

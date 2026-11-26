"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: "teal" | "indigo";
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = width < 768 ? 18 : 34;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.4 + 0.6,
      alpha: Math.random() * 0.35 + 0.12,
      hue: idx % 3 === 0 ? "indigo" : "teal",
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const draw = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "teal"
            ? `rgba(13, 148, 136, ${p.alpha * 0.7})`
            : `rgba(79, 70, 229, ${p.alpha * 0.65})`;
        ctx.fill();

        if (width >= 768) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 13000) {
              const lineAlpha = (1 - distSq / 13000) * 0.06;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(13, 148, 136, ${lineAlpha})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#f1f6fb] to-[#eef2ff]"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,#000_45%,transparent_100%)]" />

      {/* Soft daylight ocean-teal & royal-indigo ambient washes */}
      <div
        className={`absolute -left-36 -top-36 h-[460px] w-[460px] rounded-full bg-teal-400/15 blur-[130px] ${
          prefersReducedMotion ? "" : "animate-pulse-slow"
        }`}
      />
      <div
        className={`absolute -right-36 top-1/4 h-[480px] w-[480px] rounded-full bg-indigo-400/15 blur-[140px] ${
          prefersReducedMotion ? "" : "animate-pulse-slow"
        }`}
      />
      <div className="absolute bottom-0 left-1/3 h-[340px] w-[520px] rounded-full bg-emerald-400/10 blur-[130px]" />

      {/* Performant particle field */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-60"
        />
      )}
    </div>
  );
}

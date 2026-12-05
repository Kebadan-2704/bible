"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SacredCanvasBackdropProps {
  variant?: "hero-gold" | "constellation" | "sanctuary-rays";
  className?: string;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  pulse: number;
  pulseSpeed: number;
}

/**
 * GPU-lightweight HTML5 Canvas 2D ambient graphics layer rendering drifting golden dust motes,
 * sanctuary arches, and fellowship constellation lines. Automatically suspends on reduced-motion
 * and when offscreen.
 */
export function SacredCanvasBackdrop({
  variant = "hero-gold",
  className,
}: SacredCanvasBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let motes: Mote[] = [];

    const setupMotes = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count =
        variant === "constellation"
          ? Math.min(34, Math.max(16, Math.floor(width / 46)))
          : Math.min(28, Math.max(12, Math.floor(width / 55)));

      motes = Array.from({ length: count }, (_, idx) => {
        const seed = (idx * 9301 + 49297) % 233280;
        const n1 = seed / 233280;
        const n2 = ((seed * 37) % 233280) / 233280;
        const n3 = ((seed * 73) % 233280) / 233280;
        return {
          x: n1 * width,
          y: n2 * height,
          r: variant === "constellation" ? 1.4 + n3 * 1.8 : 1.1 + n3 * 2.2,
          vx: (n1 - 0.5) * (variant === "constellation" ? 0.28 : 0.16),
          vy: variant === "constellation" ? (n2 - 0.5) * 0.24 : -(0.14 + n3 * 0.28),
          alpha: 0.22 + n3 * 0.45,
          pulse: n2 * Math.PI * 2,
          pulseSpeed: 0.015 + n3 * 0.02,
        };
      });
    };

    const drawFrame = (animateStep: boolean) => {
      if (!ctx || width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      // Architectural sacred arc motif
      if (variant === "hero-gold" || variant === "sanctuary-rays") {
        const cx = width * (variant === "hero-gold" ? 0.78 : 0.5);
        const cy = height * 0.5;
        const maxR = Math.min(width, height) * 0.72;
        ctx.save();
        ctx.strokeStyle =
          variant === "hero-gold"
            ? "rgba(212, 160, 23, 0.14)"
            : "rgba(242, 201, 76, 0.12)";
        ctx.lineWidth = 1;
        for (let ring = 0.55; ring <= 1.05; ring += 0.25) {
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * ring, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (animateStep) {
        for (const m of motes) {
          m.x += m.vx;
          m.y += m.vy;
          m.pulse += m.pulseSpeed;
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) m.y = height + 10;
          if (m.y > height + 10) m.y = -10;
        }
      }

      if (variant === "constellation") {
        const maxDist = 145;
        ctx.lineWidth = 0.85;
        for (let i = 0; i < motes.length; i++) {
          for (let j = i + 1; j < motes.length; j++) {
            const dx = motes[i].x - motes[j].x;
            const dy = motes[i].y - motes[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxDist) {
              const strength = (1 - dist / maxDist) * 0.22;
              ctx.strokeStyle = `rgba(242, 201, 76, ${strength.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(motes[i].x, motes[i].y);
              ctx.lineTo(motes[j].x, motes[j].y);
              ctx.stroke();
            }
          }
        }
      }

      for (const m of motes) {
        const a = Math.max(0.08, Math.min(0.85, m.alpha + Math.sin(m.pulse) * 0.16));
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
        grad.addColorStop(0, `rgba(242, 201, 76, ${a.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(212, 160, 23, ${(a * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(212, 160, 23, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    setupMotes();
    drawFrame(false);

    if (prefersReduced) {
      const onResizeReduced = () => {
        setupMotes();
        drawFrame(false);
      };
      window.addEventListener("resize", onResizeReduced);
      return () => window.removeEventListener("resize", onResizeReduced);
    }

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(canvas);

    const loop = () => {
      if (isVisible && !document.hidden) {
        drawFrame(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    const handleResize = () => setupMotes();
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none select-none w-full h-full", className)}
    />
  );
}

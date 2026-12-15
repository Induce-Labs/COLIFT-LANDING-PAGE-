"use client";

import { useEffect, useRef } from "react";

export type TerrainTheme = "dark" | "light" | "atmosphere";
export type TerrainFormation = "wave" | "cluster" | "grid" | "flow" | "converge";

interface ParticleTerrainProps {
  theme?: TerrainTheme;
  formation?: TerrainFormation;
  className?: string;
  intensity?: number;
  horizon?: number;
  interactive?: boolean;
}

export function ParticleTerrain({
  theme = "dark",
  formation = "wave",
  className = "",
  intensity = 1,
  horizon = 0.24,
  interactive = true,
}: ParticleTerrainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formationRef = useRef<TerrainFormation>(formation);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    formationRef.current = formation;
  }, [formation]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isDesktop = window.innerWidth >= 768;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Smooth blend factor per formation for fluid transitions
    const initFormation = formationRef.current;
    const weights = {
      wave: initFormation === "wave" ? 1 : 0,
      cluster: initFormation === "cluster" ? 1 : 0,
      grid: initFormation === "grid" ? 1 : 0,
      flow: initFormation === "flow" ? 1 : 0,
      converge: initFormation === "converge" ? 1 : 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      isDesktop = window.innerWidth >= 768;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      // Lerp formation weights
      const target = formationRef.current;
      const lerpSpeed = reducedMotion ? 1 : 0.045;
      (Object.keys(weights) as TerrainFormation[]).forEach((k) => {
        const goal = k === target ? 1 : 0;
        weights[k] += (goal - weights[k]) * lerpSpeed;
      });

      // Smooth desktop pointer parallax
      if (interactive && isDesktop && !reducedMotion) {
        pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.05;
        pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.05;
      }

      const cols = isDesktop ? 100 : 55;
      const rows = isDesktop ? 44 : 24;
      const pxShift = pointerRef.current.x * 16;
      const pyShift = pointerRef.current.y * 10;

      const baseRGB =
        theme === "light"
          ? [68, 70, 74]
          : theme === "atmosphere"
          ? [242, 244, 246]
          : [212, 214, 218];

      const t = timeSec * 0.32;

      for (let r = 0; r < rows; r++) {
        // Depth from 0 (far horizon) to 1 (near foreground)
        const depth = (r + 1) / rows;
        const persp = Math.pow(depth, 1.55);
        const yBase = height * (horizon + persp * (1 - horizon + 0.08));
        const spreadX = width * (0.58 + persp * 0.72);
        const radius = 0.5 + persp * 1.0;

        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1) - 0.5; // -0.5 .. 0.5
          const nx = u * 2; // -1 .. 1

          // 1. Classic layered sine hills ("wave")
          const hWave =
            Math.sin(nx * 3.8 + t + depth * 3.2) * 18 * persp +
            Math.cos(nx * 2.1 - t * 0.75 + depth * 5.0) * 11 * persp +
            Math.sin((nx + depth) * 6.0 + t * 0.5) * 4 * persp;

          // 2. Context cluster ("cluster"): gentle concentric dome near center
          const distCenter = Math.hypot(nx * 1.15, (depth - 0.52) * 1.6);
          const hCluster =
            Math.cos(distCenter * 5.2 - t * 0.9) * 16 * Math.exp(-distCenter * 1.1) * persp;

          // 3. Structured plan ("grid"): crisp terraced ridges
          const hGrid =
            (Math.sin(nx * 5.0 + t * 0.4) * 6 + Math.sin(depth * 10.0 - t * 0.6) * 8) * persp;

          // 4. Execution flow ("flow"): directional diagonal channels
          const hFlow =
            Math.sin(nx * 4.6 - t * 1.15 + depth * 2.4) * 15 * persp +
            Math.sin(nx * 9.0 - t * 0.7) * 4 * persp;

          // 5. Jarvis convergence ("converge"): pull gently toward center + 5 harmonic lobes
          const pull = weights.converge;
          const angle = Math.atan2(depth - 0.52, nx);
          const hConverge =
            (Math.sin(distCenter * 6.5 - t * 1.2) * 14 +
              Math.cos(angle * 5 + t * 0.4) * 10 * Math.min(1, distCenter)) *
            persp;

          const elevation =
            hWave * weights.wave +
            hCluster * weights.cluster +
            hGrid * weights.grid +
            hFlow * weights.flow +
            hConverge * weights.converge;

          let x = width * 0.5 + u * spreadX + pxShift * persp;
          let y = yBase + elevation + pyShift * persp;

          // Gentle radial attraction during converge mode
          if (pull > 0.01) {
            const cx = width * 0.5;
            const cy = height * 0.48;
            const attract = pull * 0.14 * Math.exp(-distCenter * 1.4);
            x += (cx - x) * attract;
            y += (cy - y) * attract;
          }

          if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue;

          // Edge & horizon fade for cinematic softness
          const edgeFade = Math.max(0, 1 - Math.pow(Math.abs(nx), 2.8));
          const horizonFade = Math.min(1, depth * 2.1);
          const baseOpacity =
            theme === "light"
              ? 0.08 + persp * 0.28
              : theme === "atmosphere"
              ? 0.1 + persp * 0.38
              : 0.12 + persp * 0.46;

          const alpha = Math.min(0.85, baseOpacity * edgeFade * horizonFade * intensity);
          if (alpha < 0.015) continue;

          ctx.fillStyle = `rgba(${baseRGB[0]},${baseRGB[1]},${baseRGB[2]},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible || !isTabVisible || rafId) return;
      const tick = (now: number) => {
        drawFrame(now * 0.001);
        if (isVisible && isTabVisible && !reducedMotion) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    drawFrame(0);

    if (!reducedMotion) {
      startLoop();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || !isDesktop || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, [theme, intensity, horizon, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

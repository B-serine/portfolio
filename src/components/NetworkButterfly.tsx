"use client";
import { useEffect, useRef } from "react";

// Hero artwork: a butterfly whose wings are a living node graph, drawn on canvas.
type Node = { x: number; y: number; lower: boolean; phase: number; dx: number; dy: number };

// Right-hand wings in a unit space (x: 0..1 from the body, y: -1..1). The left side is mirrored.
const UPPER = "M.02 -.08C.14 -.62 .52 -.94 .86 -.84C1.08 -.74 .94 -.3 .64 -.1C.42 .02 .16 .02 .02 -.02Z";
const LOWER = "M.02 .04C.34 0 .74 .12 .7 .42C.68 .6 .52 .56 .46 .7C.34 .92 .1 .72 .04 .4Z";

export default function NetworkButterfly() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paths = [new Path2D(UPPER), new Path2D(LOWER)];

    // Seeded random so the wing pattern is the same on every visit.
    let seed = 11;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const nodes: Node[] = [];
    paths.forEach((path, i) => {
      const target = nodes.length + (i === 0 ? 62 : 38);
      let tries = 0;
      while (nodes.length < target && tries++ < 6000) {
        const x = rand() * 1.05;
        const y = rand() * 1.9 - 0.95;
        const min = i === 0 ? 0.075 : 0.07;
        if (ctx.isPointInPath(path, x, y) && nodes.every((n) => Math.hypot(n.x - x, n.y - y) > min)) {
          nodes.push({ x, y, lower: i === 1, phase: rand() * 6.28, dx: 0, dy: 0 });
        }
      }
    });
    const edges: [number, number][] = [];
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y), same: a.lower === b.lower }))
        .filter((o) => o.same && o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 3)
        .forEach(({ j }) => {
          if (!edges.some(([p, q]) => (p === j && q === i))) edges.push([i, j]);
        });
    });

    let w = 0, h = 0, raf = 0, visible = true;
    const pointer = { x: -999, y: -999 };
    const dust = Array.from({ length: 46 }, () => ({ x: rand(), y: rand(), r: rand() * 1.6 + 0.4, s: rand() * 0.5 + 0.2 }));

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w / 2.3, h / 2.05);
      const cx = w / 2;
      const cy = h / 2 + (reduced ? 0 : Math.sin(t * 0.9) * 6);
      const beat = reduced ? 1 : 0.86 + 0.14 * Math.cos(t * 1.5);

      for (const d of dust) {
        const y = (d.y - (reduced ? 0 : t * d.s * 0.02) + 10) % 1;
        ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t * d.s + d.x * 9));
        ctx.fillStyle = "#F9D7EC";
        ctx.beginPath();
        ctx.arc(d.x * w, y * h, d.r, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(side * scale * beat, scale);
        paths.forEach((path, i) => {
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.15);
          g.addColorStop(0, "rgba(108,67,184,.55)");
          g.addColorStop(1, i === 0 ? "rgba(242,166,213,.20)" : "rgba(185,154,255,.22)");
          ctx.fillStyle = g;
          ctx.fill(path);
          ctx.strokeStyle = i === 0 ? "rgba(242,166,213,.85)" : "rgba(185,154,255,.85)";
          ctx.lineWidth = 1.4 / scale;
          ctx.stroke(path);
        });
        ctx.restore();

        const pts = nodes.map((n) => {
          const x = cx + side * n.x * scale * beat;
          const y = cy + n.y * scale;
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const push = dist < 90 ? (1 - dist / 90) * 16 : 0;
          return { x: x + (push ? ((x - pointer.x) / (dist || 1)) * push : 0), y: y + (push ? ((y - pointer.y) / (dist || 1)) * push : 0), push };
        });

        ctx.lineWidth = 0.8;
        ctx.strokeStyle = "rgba(249,215,236,.28)";
        ctx.beginPath();
        for (const [a, b] of edges) {
          ctx.moveTo(pts[a].x, pts[a].y);
          ctx.lineTo(pts[b].x, pts[b].y);
        }
        ctx.stroke();

        pts.forEach((p, i) => {
          const glow = reduced ? 0.3 : Math.max(0, Math.sin(t * 1.4 + nodes[i].phase)) ** 6;
          ctx.fillStyle = i % 5 === 0 ? "#F2A6D5" : "#E6DAFF";
          if (glow > 0.2 || p.push) {
            ctx.globalAlpha = 0.18;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 9, 0, 6.283);
            ctx.fill();
          }
          ctx.globalAlpha = 0.6 + glow * 0.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 + glow * 1.6, 0, 6.283);
          ctx.fill();
          ctx.globalAlpha = 1;
        });
      }

      // Body and antennae
      ctx.strokeStyle = "#F9D7EC";
      ctx.lineCap = "round";
      ctx.lineWidth = scale * 0.035;
      ctx.beginPath();
      ctx.moveTo(cx, cy - scale * 0.2);
      ctx.lineTo(cx, cy + scale * 0.42);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - scale * 0.2);
        ctx.quadraticCurveTo(cx + side * scale * 0.04, cy - scale * 0.58, cx + side * scale * 0.24, cy - scale * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + side * scale * 0.24, cy - scale * 0.7, 3.5, 0, 6.283);
        ctx.fillStyle = "#F2A6D5";
        ctx.fill();
      }
    };

    const loop = (ms: number) => {
      draw(ms);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced) draw(0);
      else if (visible) raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="h-full w-full" role="img" aria-label="An animated butterfly whose wings are made of a glowing neural network" />;
}

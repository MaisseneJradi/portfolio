"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };

const LINK_DISTANCE = 130;
const POINTER_RADIUS = 190;
const MAX_SPEED = 0.45;
const BUCKETS = 5;

/**
 * Decorative particle graph: nodes drift, link to close neighbours and lean
 * toward the cursor. Pauses off-screen / in background tabs, caps DPR at 2,
 * and renders a single still frame under `prefers-reduced-motion`.
 */
export function NeuralField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Touch devices get no cursor interaction, so a calmer 30fps drift is enough.
    const frameInterval = window.matchMedia("(pointer: fine)").matches ? 0 : 1000 / 30;
    const pointer = { x: -9999, y: -9999 };
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let inView = true;
    // Hold the loop until the browser is idle so it never competes with hydration.
    let ready = false;
    let colors = readColors();

    function readColors() {
      const style = getComputedStyle(document.documentElement);
      return {
        node: style.getPropertyValue("--graph-node").trim() || "237 234 228",
        brand: style.getPropertyValue("--graph-brand").trim() || "255 107 74",
      };
    }

    function createNode(): Node {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.08 + Math.random() * 0.25;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1 + Math.random() * 1.4,
      };
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(Math.min(90, Math.max(24, (width * height) / 15000)));
      while (nodes.length < target) nodes.push(createNode());
      nodes = nodes.slice(0, target);
      for (const node of nodes) {
        node.x = Math.min(node.x, width);
        node.y = Math.min(node.y, height);
      }
      if (!running) draw();
    }

    function step() {
      for (const node of nodes) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < POINTER_RADIUS && dist > 1) {
          node.vx += (dx / dist) * 0.012;
          node.vy += (dy / dist) * 0.012;
        }
        const speed = Math.hypot(node.vx, node.vy);
        if (speed > MAX_SPEED) {
          node.vx *= MAX_SPEED / speed;
          node.vy *= MAX_SPEED / speed;
        }
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }
    }

    // Lines are bucketed by opacity so each frame issues a handful of strokes, not hundreds.
    const linkBuckets: Path2D[] = [];
    const pointerBuckets: Path2D[] = [];

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, width, height);
      c.lineWidth = 1;
      for (let k = 0; k < BUCKETS; k++) {
        linkBuckets[k] = new Path2D();
        pointerBuckets[k] = new Path2D();
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DISTANCE * LINK_DISTANCE) continue;
          const bucket = Math.min(BUCKETS - 1, Math.floor((1 - Math.sqrt(d2) / LINK_DISTANCE) * BUCKETS));
          linkBuckets[bucket].moveTo(a.x, a.y);
          linkBuckets[bucket].lineTo(b.x, b.y);
        }
      }

      const farNodes = new Path2D();
      const nearNodes = new Path2D();
      for (const node of nodes) {
        const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
        if (dist < POINTER_RADIUS) {
          const bucket = Math.min(BUCKETS - 1, Math.floor((1 - dist / POINTER_RADIUS) * BUCKETS));
          pointerBuckets[bucket].moveTo(node.x, node.y);
          pointerBuckets[bucket].lineTo(pointer.x, pointer.y);
          nearNodes.moveTo(node.x + node.r + 0.8, node.y);
          nearNodes.arc(node.x, node.y, node.r + 0.8, 0, Math.PI * 2);
        } else {
          farNodes.moveTo(node.x + node.r, node.y);
          farNodes.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        }
      }

      for (let k = 0; k < BUCKETS; k++) {
        const strength = (k + 1) / BUCKETS;
        c.strokeStyle = `rgb(${colors.node} / ${strength * 0.22})`;
        c.stroke(linkBuckets[k]);
        c.strokeStyle = `rgb(${colors.brand} / ${strength * 0.55})`;
        c.stroke(pointerBuckets[k]);
      }
      c.fillStyle = `rgb(${colors.node} / 0.55)`;
      c.fill(farNodes);
      c.fillStyle = `rgb(${colors.brand})`;
      c.fill(nearNodes);
    }

    let last = 0;
    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < frameInterval) return;
      last = now;
      step();
      draw();
    }

    function sync() {
      const shouldRun = ready && inView && !document.hidden && !reducedMotion.matches;
      if (shouldRun && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
        draw();
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const rect = canvas!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function onPointerLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    viewObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);

    resize();
    const hasIdle = typeof window.requestIdleCallback === "function"; // missing in older Safari
    let idleHandle = 0;
    const markReady = () => {
      ready = true;
      sync();
    };
    const scheduleStart = () => {
      idleHandle = hasIdle ? window.requestIdleCallback(markReady, { timeout: 4000 }) : window.setTimeout(markReady, 1500);
    };
    if (document.readyState === "complete") scheduleStart();
    else window.addEventListener("load", scheduleStart, { once: true });

    return () => {
      window.removeEventListener("load", scheduleStart);
      if (hasIdle) window.cancelIdleCallback(idleHandle);
      else window.clearTimeout(idleHandle);
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}

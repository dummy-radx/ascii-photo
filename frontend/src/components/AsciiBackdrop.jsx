import { useEffect, useRef } from "react";

const BG_RAMP = " .,:;~-+*";
const FONT = "'Courier New', ui-monospace, Menlo, monospace";

export default function AsciiBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let rafId = 0;
    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    const cellH = 18;
    const cellW = cellH * 0.6;
    const startTime = performance.now();
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, presence: 0 };
    const ripples = [];
    const dust = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: 0.25 + Math.random() * 0.85,
      p: Math.random() * 6.28,
    }));

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const smooth = (a, b, x) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / cellW);
      rows = Math.ceil(H / cellH);
    }

    const setMouse = (x, y) => {
      if (!mouse.active && mouse.presence < 0.05) {
        mouse.sx = x;
        mouse.sy = y;
      }
      mouse.x = x;
      mouse.y = y;
      mouse.active = true;
    };

    const onPointerMove = (e) => setMouse(e.clientX, e.clientY);
    const onPointerLeave = () => { mouse.active = false; };
    const onBlur = () => { mouse.active = false; };
    const onPointerDown = (e) => {
      setMouse(e.clientX, e.clientY);
      ripples.push({ x: e.clientX, y: e.clientY, t: (performance.now() - startTime) / 1000 });
    };

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    };

    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onBlur);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    resize();

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      const t = (now - startTime) / 1000;
      const motion = reduceMotion ? 0.2 : 1;
      const tm = t * motion;

      mouse.sx += (mouse.x - mouse.sx) * 0.12;
      mouse.sy += (mouse.y - mouse.sy) * 0.12;
      mouse.presence += ((mouse.active ? 1 : 0) - mouse.presence) * 0.06;

      // Clean expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (t - ripples[i].t > 2.2) ripples.splice(i, 1);
      }

      ctx.fillStyle = "#060506";
      ctx.fillRect(0, 0, W, H);

      // Soft warm rose glow behind the center
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, Math.max(W, H) * 0.55);
      glow.addColorStop(0, "rgba(214, 118, 126, 0.11)");
      glow.addColorStop(0.55, "rgba(120, 62, 68, 0.04)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Drifting ASCII character field + diagonal beam + cursor & click ripples
      ctx.font = `${cellH * 0.9}px ${FONT}`;
      ctx.textBaseline = "top";
      const fade = smooth(0, 1.2, t);
      const R = Math.max(130, H * 0.22);

      for (let r = 0; r < rows; r++) {
        const y = r * cellH;
        const w = r / rows;
        for (let c = 0; c < cols; c++) {
          const x = c * cellW;
          const n =
            Math.sin(c * 0.09 + tm * 0.35) +
            Math.sin(r * 0.15 - tm * 0.25 + c * 0.03) +
            Math.sin((c + r) * 0.05 + tm * 0.2);
          const v = (n + 3) / 6;
          const u = c / cols;
          const beam = Math.exp(-Math.pow((u - 0.18 - w * 0.52) * 4.0, 2)) * (1 - w * 0.45);
          let level = v * (0.36 + beam * 0.92);

          let boost = 0;
          if (mouse.presence > 0.01) {
            const dx = x - mouse.sx;
            const dy = y - mouse.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < R * R) {
              const f = Math.pow(1 - d2 / (R * R), 2) * mouse.presence;
              boost += f * 0.55;
            }
          }

          for (const rp of ripples) {
            const age = t - rp.t;
            const radius = age * 420;
            const rd = Math.hypot(x - rp.x, y - rp.y);
            const band = 1 - Math.abs(rd - radius) / 48;
            if (band > 0) {
              boost += band * band * (1 - age / 2.2) * 0.7;
            }
          }

          level = clamp(level + boost * 0.6, 0, 1);
          if (level < 0.24) continue;

          const idx = clamp(Math.floor(level * BG_RAMP.length), 1, BG_RAMP.length - 1);
          const ch = boost > 0.35 && (c + r) % 7 === 0 ? "♡" : BG_RAMP[idx];

          ctx.fillStyle = boost > 0.15 ? "rgb(248, 190, 194)" : "rgb(224, 198, 196)";
          ctx.globalAlpha = fade * clamp((level - 0.24) * 0.85 + boost * 0.4, 0, 0.65);
          ctx.fillText(ch, x, y);
        }
      }

      // Floating warm dust motes
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(255, 214, 214, 0.35)";
      for (const d of dust) {
        const dx = ((d.x + tm * 0.004 * d.s) % 1) * W;
        const dy = ((d.y - tm * 0.006 * d.s + 1) % 1) * H + Math.sin(tm * 0.5 + d.p) * 8;
        ctx.fillRect(dx, dy, d.s * 1.8, d.s * 1.8);
      }

      // Subtle vignette
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.58)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas className="ascii-bg-canvas" ref={canvasRef} aria-hidden="true" />;
}

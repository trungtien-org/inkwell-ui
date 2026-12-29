/**
 * @registry name="living-botanical-canvas" type="block" title="LivingBotanicalCanvas" description="Procedural watercolor, sumi-e ink bamboo, Dong Ho lotus pond, and chalkboard starry-night canvas that automatically freezes off-screen or under prefers-reduced-motion." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { createPrng } from "../lib/sketch-engine";
import { useViewportAnimation } from "../lib/use-viewport-animation";
import { useInkwell } from "../provider/InkwellProvider";

export type BotanicalScene = "lotus" | "bamboo" | "blueprint" | "blossom" | "starry-chalk";

export interface LivingBotanicalCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  scene?: BotanicalScene;
  height?: number;
  wind?: number;
  density?: number;
  animate?: boolean;
  caption?: string;
}

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  phase: number;
  spin: number;
  tint: string;
}

function drawLotusScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  wind: number,
  dark: boolean,
  particles: PetalParticle[],
) {
  // Warm Dong Ho giay diep paper or midnight lacquer backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (dark) {
    bg.addColorStop(0, "#1c1511");
    bg.addColorStop(1, "#2a1f18");
  } else {
    bg.addColorStop(0, "#f7efdb");
    bg.addColorStop(0.55, "#f2e5c6");
    bg.addColorStop(1, "#e9d8b2");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle watercolor pond wash
  const pond = ctx.createRadialGradient(w * 0.55, h * 0.78, 12, w * 0.55, h * 0.78, w * 0.58);
  pond.addColorStop(0, dark ? "rgba(74, 154, 156, 0.25)" : "rgba(35, 78, 82, 0.16)");
  pond.addColorStop(0.65, dark ? "rgba(232, 184, 75, 0.1)" : "rgba(212, 155, 39, 0.12)");
  pond.addColorStop(1, "transparent");
  ctx.fillStyle = pond;
  ctx.fillRect(0, 0, w, h);

  // Traditional red sun / harvest moon disc (Dong Ho vermilion)
  ctx.save();
  ctx.beginPath();
  ctx.arc(w * 0.8, h * 0.24, Math.min(w, h) * 0.13, 0, Math.PI * 2);
  ctx.fillStyle = dark ? "rgba(224, 79, 62, 0.82)" : "rgba(192, 50, 33, 0.86)";
  ctx.fill();
  ctx.strokeStyle = dark ? "#e8b84b" : "#1e1a16";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Concentric gentle pond ripples
  ctx.strokeStyle = dark ? "rgba(232, 184, 75, 0.22)" : "rgba(35, 78, 82, 0.2)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    const phase = (t * 0.35 + i * 0.33) % 1;
    const rx = 28 + phase * 95;
    const ry = rx * 0.26;
    ctx.globalAlpha = (1 - phase) * 0.6;
    ctx.beginPath();
    ctx.ellipse(w * 0.28 + i * w * 0.22, h * 0.82, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Carved-outline lotus pads
  const pads = [
    { x: w * 0.24, y: h * 0.78, r: 44 },
    { x: w * 0.56, y: h * 0.83, r: 54 },
    { x: w * 0.78, y: h * 0.76, r: 38 },
  ];
  for (const pad of pads) {
    const sway = Math.sin(t * 1.1 + pad.x * 0.01) * 3 * wind;
    ctx.save();
    ctx.translate(pad.x + sway, pad.y);
    ctx.beginPath();
    ctx.ellipse(0, 0, pad.r, pad.r * 0.42, 0, 0.15, Math.PI * 1.92);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = dark ? "rgba(56, 122, 108, 0.72)" : "rgba(35, 78, 82, 0.62)";
    ctx.fill();
    ctx.strokeStyle = dark ? "#e8b84b" : "#1e1a16";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Two stylized Dong Ho lotus blossoms with stems
  const flowers = [
    { x: w * 0.38, y: h * 0.5, scale: 1.05 },
    { x: w * 0.65, y: h * 0.58, scale: 0.78 },
  ];
  for (const fl of flowers) {
    const sway = Math.sin(t * 1.3 + fl.x * 0.02) * 5 * wind;
    const fx = fl.x + sway;
    const fy = fl.y;
    // Stem
    ctx.beginPath();
    ctx.moveTo(fl.x, h * 0.92);
    ctx.quadraticCurveTo(fl.x + sway * 0.5, h * 0.72, fx, fy + 8);
    ctx.strokeStyle = dark ? "#8cc4a6" : "#1e1a16";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Petals
    const petalAngles = [-0.75, -0.38, 0, 0.38, 0.75];
    for (const ang of petalAngles) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(-14 * fl.scale, -14 * fl.scale, -10 * fl.scale, -34 * fl.scale, 0, -40 * fl.scale);
      ctx.bezierCurveTo(10 * fl.scale, -34 * fl.scale, 14 * fl.scale, -14 * fl.scale, 0, 6);
      ctx.fillStyle = ang === 0
        ? dark ? "#f08876" : "#d95b49"
        : dark ? "#e8b09a" : "#e99684";
      ctx.fill();
      ctx.strokeStyle = dark ? "#f5e6ca" : "#1e1a16";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }
    // Golden ochre lotus heart
    ctx.beginPath();
    ctx.arc(fx, fy - 4, 7 * fl.scale, 0, Math.PI * 2);
    ctx.fillStyle = "#e0a932";
    ctx.fill();
    ctx.strokeStyle = dark ? "#1b1410" : "#1e1a16";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Drifting golden pollen / diep sparkles
  for (const p of particles) {
    const px = ((p.x * w + t * 14 * p.speedX * wind) % (w + 20)) - 10;
    const py = ((p.y * h + Math.sin(t + p.phase) * 10) % h + h) % h;
    ctx.beginPath();
    ctx.arc(px, py, p.size * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = dark ? "rgba(232, 184, 75, 0.55)" : "rgba(212, 155, 39, 0.55)";
    ctx.fill();
  }
}

function drawBambooScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  wind: number,
  dark: boolean,
  particles: PetalParticle[],
) {
  ctx.fillStyle = dark ? "#151311" : "#faf6ee";
  ctx.fillRect(0, 0, w, h);

  // Distant misty ink mountain wash
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.quadraticCurveTo(w * 0.25, h * 0.45, w * 0.55, h * 0.68);
  ctx.quadraticCurveTo(w * 0.8, h * 0.35, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = dark ? "rgba(242, 234, 220, 0.06)" : "rgba(28, 25, 23, 0.07)";
  ctx.fill();

  // Bamboo stalks
  const stalks = [
    { x: w * 0.22, width: 6, segments: 5, alpha: 0.9 },
    { x: w * 0.36, width: 4.2, segments: 6, alpha: 0.55 },
    { x: w * 0.72, width: 5.5, segments: 5, alpha: 0.82 },
    { x: w * 0.84, width: 3.5, segments: 6, alpha: 0.45 },
  ];

  const inkRgb = dark ? "240, 232, 217" : "28, 25, 23";

  for (const s of stalks) {
    const segH = (h * 0.9) / s.segments;
    let cx = s.x;
    let cy = h + 6;
    for (let i = 0; i < s.segments; i++) {
      const bend = Math.sin(t * 1.15 + i * 0.45 + s.x * 0.01) * (2.5 + i * 1.4) * wind;
      const nx = cx + bend;
      const ny = cy - segH;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo((cx + nx) / 2 + 1.5, (cy + ny) / 2, nx, ny);
      ctx.strokeStyle = `rgba(${inkRgb}, ${s.alpha})`;
      ctx.lineWidth = Math.max(1.8, s.width - i * 0.45);
      ctx.lineCap = "round";
      ctx.stroke();

      // Bamboo node joint
      ctx.beginPath();
      ctx.moveTo(nx - s.width * 0.9, ny);
      ctx.lineTo(nx + s.width * 0.9, ny);
      ctx.strokeStyle = `rgba(${inkRgb}, ${Math.min(1, s.alpha + 0.1)})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Sumi-e bamboo leaves at upper nodes
      if (i >= 1) {
        const dir = i % 2 === 0 ? 1 : -1;
        for (let l = 0; l < 3; l++) {
          const ang = dir * (0.4 + l * 0.34) + bend * 0.025;
          const len = 26 + (2 - l) * 8;
          ctx.save();
          ctx.translate(nx, ny);
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(dir * len * 0.5, -5, dir * len, 2);
          ctx.quadraticCurveTo(dir * len * 0.45, 5, 0, 0);
          ctx.fillStyle = `rgba(${inkRgb}, ${s.alpha * 0.85})`;
          ctx.fill();
          ctx.restore();
        }
      }

      cx = nx;
      cy = ny;
    }
  }

  // Diagonal ink rain streaks
  ctx.strokeStyle = `rgba(${inkRgb}, ${dark ? 0.25 : 0.22})`;
  ctx.lineWidth = 1.1;
  for (const p of particles) {
    const rx = ((p.x * w - t * 38 * wind) % (w + 40) + w + 40) % (w + 40) - 20;
    const ry = ((p.y * h + t * 145 * p.speedY) % (h + 30)) - 15;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5 * wind, ry + 16);
    ctx.stroke();
  }
}

function drawBlueprintScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  wind: number,
  dark: boolean,
) {
  // Architectural vellum (light) or cyanotype blueprint (dark)
  ctx.fillStyle = dark ? "#0e1a2b" : "#eef4fa";
  ctx.fillRect(0, 0, w, h);

  const minorGrid = dark ? "rgba(120, 196, 250, 0.1)" : "rgba(29, 78, 137, 0.1)";
  const majorGrid = dark ? "rgba(120, 196, 250, 0.22)" : "rgba(29, 78, 137, 0.22)";
  const lineCol = dark ? "#88cdfc" : "#1d4e89";
  const accentCol = dark ? "#f29664" : "#c2572a";

  // 20px minor & 100px major drafting grid
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 20) {
    ctx.strokeStyle = x % 100 === 0 ? majorGrid : minorGrid;
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 20) {
    ctx.strokeStyle = y % 100 === 0 ? majorGrid : minorGrid;
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }

  // Pavilion / Atelier architectural elevation sketch with corner overshoots
  const bx = w * 0.18;
  const by = h * 0.42;
  const bw = w * 0.64;
  const bh = h * 0.36;
  const ov = 14;

  ctx.strokeStyle = lineCol;
  ctx.lineWidth = 1.6;
  // Overshoot rectangle walls
  ctx.beginPath();
  ctx.moveTo(bx - ov, by);
  ctx.lineTo(bx + bw + ov, by);
  ctx.moveTo(bx - ov, by + bh);
  ctx.lineTo(bx + bw + ov, by + bh);
  ctx.moveTo(bx, by - ov);
  ctx.lineTo(bx, by + bh + ov);
  ctx.moveTo(bx + bw, by - ov);
  ctx.lineTo(bx + bw, by + bh + ov);
  ctx.stroke();

  // Pitched atelier roof with overhang & overshoot rafters
  const ridgeX = bx + bw * 0.5;
  const ridgeY = h * 0.16;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(bx - 24, by + 6);
  ctx.lineTo(ridgeX + 10, ridgeY - 6);
  ctx.moveTo(bx + bw + 24, by + 6);
  ctx.lineTo(ridgeX - 10, ridgeY - 6);
  ctx.stroke();

  // Subtle compass construction arcs (animated sweep)
  const pulse = Math.sin(t * 0.8 * wind) * 0.08;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = dark ? "rgba(136, 205, 252, 0.42)" : "rgba(29, 78, 137, 0.36)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(ridgeX, by, bw * 0.34, Math.PI * (1.05 + pulse), Math.PI * (1.95 + pulse));
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(bx + bw * 0.5, by + bh * 0.52, bh * 0.36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Arched studio window & columns inside elevation
  ctx.strokeStyle = lineCol;
  ctx.lineWidth = 1.3;
  for (let i = 1; i <= 3; i++) {
    const cx = bx + (bw * i) / 4;
    ctx.beginPath();
    ctx.moveTo(cx, by);
    ctx.lineTo(cx, by + bh);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(ridgeX, by + bh * 0.52, bh * 0.24, Math.PI, 0);
  ctx.lineTo(ridgeX + bh * 0.24, by + bh);
  ctx.moveTo(ridgeX - bh * 0.24, by + bh * 0.52);
  ctx.lineTo(ridgeX - bh * 0.24, by + bh);
  ctx.stroke();

  // Red-ochre dimension callout bar along bottom (`240mm · 1:50`)
  const dimY = by + bh + 22;
  ctx.strokeStyle = accentCol;
  ctx.fillStyle = accentCol;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(bx, dimY);
  ctx.lineTo(bx + bw, dimY);
  ctx.moveTo(bx, dimY - 5);
  ctx.lineTo(bx, dimY + 5);
  ctx.moveTo(bx + bw, dimY - 5);
  ctx.lineTo(bx + bw, dimY + 5);
  ctx.stroke();

  ctx.font = '600 11px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("2400mm · ELEVATION A-1 · SCALE 1:50", ridgeX, dimY - 6);
}

function drawBlossomScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  wind: number,
  dark: boolean,
  particles: PetalParticle[],
) {
  // Cold-press watercolor sky gradient
  const sky = ctx.createLinearGradient(0, 0, w, h);
  if (dark) {
    sky.addColorStop(0, "#151c27");
    sky.addColorStop(1, "#22293a");
  } else {
    sky.addColorStop(0, "#fcf8f0");
    sky.addColorStop(0.5, "#f7ece6");
    sky.addColorStop(1, "#edf2ef");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft pigment blooms
  const washes = [
    { x: w * 0.22, y: h * 0.3, r: w * 0.34, c: dark ? "rgba(94,192,187,0.16)" : "rgba(42,123,123,0.14)" },
    { x: w * 0.76, y: h * 0.42, r: w * 0.38, c: dark ? "rgba(235,140,114,0.18)" : "rgba(209,109,84,0.16)" },
    { x: w * 0.5, y: h * 0.85, r: w * 0.42, c: dark ? "rgba(242,200,106,0.12)" : "rgba(232,185,86,0.16)" },
  ];
  for (const wash of washes) {
    const g = ctx.createRadialGradient(wash.x, wash.y, 10, wash.x, wash.y, wash.r);
    g.addColorStop(0, wash.c);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Sweeping gnarled ink branch from top-left
  ctx.save();
  ctx.strokeStyle = dark ? "#d8c7b8" : "#40312a";
  ctx.lineWidth = 4.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8, h * 0.38);
  ctx.bezierCurveTo(w * 0.18, h * 0.32, w * 0.38, h * 0.18, w * 0.62, h * 0.28);
  ctx.stroke();

  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(w * 0.28, h * 0.28);
  ctx.quadraticCurveTo(w * 0.38, h * 0.12, w * 0.52, h * 0.1);
  ctx.stroke();

  // Watercolor blossom clusters along branch
  const blooms = [
    { x: w * 0.16, y: h * 0.32, s: 12 },
    { x: w * 0.29, y: h * 0.26, s: 15 },
    { x: w * 0.43, y: h * 0.18, s: 13 },
    { x: w * 0.51, y: h * 0.12, s: 11 },
    { x: w * 0.58, y: h * 0.27, s: 14 },
  ];
  for (const b of blooms) {
    const dx = Math.sin(t * 1.4 + b.x) * 2 * wind;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + 0.3;
      ctx.beginPath();
      ctx.arc(b.x + dx + Math.cos(a) * b.s * 0.55, b.y + Math.sin(a) * b.s * 0.55, b.s * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = dark ? "rgba(244, 166, 152, 0.72)" : "rgba(220, 118, 104, 0.52)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(b.x + dx, b.y, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = "#e6b446";
    ctx.fill();
  }
  ctx.restore();

  // Floating translucent petals
  for (const p of particles) {
    const px = ((p.x * w + t * 28 * p.speedX * wind) % (w + 30)) - 15;
    const py = ((p.y * h + t * 22 * p.speedY + Math.sin(t * 1.8 + p.phase) * 8) % (h + 24)) - 12;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * p.spin + p.phase);
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.9, p.size * 0.48, 0, 0, Math.PI * 2);
    ctx.fillStyle = p.tint;
    ctx.fill();
    ctx.restore();
  }
}

function drawStarryChalkScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  wind: number,
  dark: boolean,
  particles: PetalParticle[],
) {
  ctx.fillStyle = dark ? "#162921" : "#f3efe6";
  ctx.fillRect(0, 0, w, h);

  // Soft chalk smudge clouds
  const cloud = ctx.createRadialGradient(w * 0.35, h * 0.45, 10, w * 0.35, h * 0.45, w * 0.5);
  cloud.addColorStop(0, dark ? "rgba(243, 240, 230, 0.08)" : "rgba(28, 92, 88, 0.09)");
  cloud.addColorStop(1, "transparent");
  ctx.fillStyle = cloud;
  ctx.fillRect(0, 0, w, h);

  // Chalk crescent moon (dark) or sunlit chalk compass disc (light)
  ctx.save();
  ctx.translate(w * 0.78, h * 0.28);
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0.3, Math.PI * 1.85);
  ctx.quadraticCurveTo(-5, 0, 18, 8);
  ctx.strokeStyle = dark ? "#ffe07d" : "#b84a39";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  // Hand-sketched constellation lines
  const stars = [
    { x: w * 0.16, y: h * 0.32 },
    { x: w * 0.29, y: h * 0.22 },
    { x: w * 0.44, y: h * 0.34 },
    { x: w * 0.56, y: h * 0.2 },
    { x: w * 0.62, y: h * 0.46 },
  ];
  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = dark ? "rgba(243, 240, 230, 0.38)" : "rgba(29, 40, 36, 0.38)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  stars.forEach((st, idx) => {
    if (idx === 0) ctx.moveTo(st.x, st.y);
    else ctx.lineTo(st.x, st.y);
  });
  ctx.stroke();
  ctx.restore();

  // Twinkling chalk stars
  stars.forEach((st, idx) => {
    const r = 4 + Math.sin(t * 2.2 + idx) * 1.4;
    ctx.strokeStyle = dark
      ? idx % 2 === 0
        ? "#ffe07d"
        : "#fbf9f0"
      : idx % 2 === 0
        ? "#1c5c58"
        : "#b84a39";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(st.x - r * 1.7, st.y);
    ctx.lineTo(st.x + r * 1.7, st.y);
    ctx.moveTo(st.x, st.y - r * 1.7);
    ctx.lineTo(st.x, st.y + r * 1.7);
    ctx.stroke();
  });

  // Chalk hill silhouette + chalk dust motes
  ctx.beginPath();
  ctx.moveTo(0, h * 0.84);
  ctx.quadraticCurveTo(w * 0.35, h * 0.68, w * 0.68, h * 0.82);
  ctx.quadraticCurveTo(w * 0.86, h * 0.88, w, h * 0.78);
  ctx.strokeStyle = dark ? "rgba(243, 240, 230, 0.55)" : "rgba(29, 40, 36, 0.62)";
  ctx.lineWidth = 2;
  ctx.stroke();

  for (const p of particles) {
    const px = ((p.x * w + Math.sin(t * 0.7 + p.phase) * 12 * wind) % w + w) % w;
    const py = ((p.y * h + Math.cos(t * 0.9 + p.phase) * 9) % h + h) % h;
    const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase));
    ctx.beginPath();
    ctx.arc(px, py, p.size * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = dark
      ? `rgba(255, 224, 125, ${alpha.toFixed(2)})`
      : `rgba(28, 92, 88, ${(alpha * 0.65).toFixed(2)})`;
    ctx.fill();
  }
}

export function LivingBotanicalCanvas({
  scene,
  height = 240,
  wind = 1,
  density = 24,
  animate = true,
  caption,
  className,
  ...props
}: LivingBotanicalCanvasProps) {
  const { theme, mode } = useInkwell();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const { active } = useViewportAnimation(containerRef, animate);

  const effectiveScene: BotanicalScene =
    scene ??
    (theme === "woodblock"
      ? "lotus"
      : theme === "draft"
        ? "blueprint"
        : theme === "watercolor"
          ? "blossom"
          : theme === "chalk"
            ? "starry-chalk"
            : "bamboo");

  const particles = React.useMemo<PetalParticle[]>(() => {
    const rand = createPrng(`botanical-${effectiveScene}-${density}`);
    const tints = [
      "rgba(220, 118, 104, 0.55)",
      "rgba(235, 168, 148, 0.62)",
      "rgba(232, 185, 86, 0.52)",
      "rgba(94, 178, 168, 0.45)",
    ];
    return Array.from({ length: Math.max(8, Math.min(60, density)) }, () => ({
      x: rand(),
      y: rand(),
      size: 3.5 + rand() * 5.5,
      speedX: 0.6 + rand() * 1.2,
      speedY: 0.7 + rand() * 1.1,
      phase: rand() * Math.PI * 2,
      spin: (rand() - 0.5) * 1.8,
      tint: tints[Math.floor(rand() * tints.length)],
    }));
  }, [effectiveScene, density]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const renderFrame = (dt: number) => {
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(240, Math.round(rect.width || 480));
      const cssH = height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      time += dt;

      const dark = mode === "dark";
      if (effectiveScene === "lotus") {
        drawLotusScene(ctx, cssW, cssH, time, wind, dark, particles);
      } else if (effectiveScene === "blueprint") {
        drawBlueprintScene(ctx, cssW, cssH, time, wind, dark);
      } else if (effectiveScene === "bamboo") {
        drawBambooScene(ctx, cssW, cssH, time, wind, dark, particles);
      } else if (effectiveScene === "blossom") {
        drawBlossomScene(ctx, cssW, cssH, time, wind, dark, particles);
      } else {
        drawStarryChalkScene(ctx, cssW, cssH, time, wind, dark, particles);
      }
    };

    // Always draw initial static frame immediately (SSR/reduced-motion safe)
    renderFrame(0);
    if (!active) return;

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      renderFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, effectiveScene, height, wind, mode, particles]);

  return (
    <div
      ref={containerRef}
      className={cn("ink-frame relative overflow-hidden p-0", className)}
      {...props}
    >
      <canvas
        ref={canvasRef}
        style={{ height }}
        className="block w-full"
        aria-label={caption ?? `Procedural ${effectiveScene} illustration`}
      />
      {caption ? (
        <div className="flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-4 py-2 text-xs text-[var(--ink-muted)]">
          <span className="ink-font-hand text-sm text-[var(--ink-fg)]">{caption}</span>
          <span className="ink-font-mono opacity-75">{active ? "LIVE" : "PAUSED"}</span>
        </div>
      ) : null}
    </div>
  );
}

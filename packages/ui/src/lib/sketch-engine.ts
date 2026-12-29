/**
 * Inkwell Deterministic Sketch Engine
 *
 * Zero-dependency procedural hand-drawn geometry generator inspired by Rough.js
 * and architectural pen-and-ink craft. Produces stable SVG path data (`d`) from
 * deterministic seeds so components never jitter across React re-renders.
 */

export interface SketchOptions {
  /** Deterministic seed string or integer */
  seed?: string | number;
  /** Roughness intensity (0 = exact, 0.55 = subtle, 1.15 = hand, 1.9 = expressive) */
  roughness?: number;
  /** Mid-segment perpendicular curvature factor (default: 1.0) */
  bowing?: number;
  /** Whether to draw a lighter overlapping second pass (default: true) */
  doubleStroke?: boolean;
  /** Architectural corner extension in px (default: 0; > 0 for draft theme) */
  overshoot?: number;
}

export interface HachureOptions extends SketchOptions {
  /** Hachure angle in degrees (default: -42) */
  angle?: number;
  /** Distance between parallel hatching lines in px (default: 7) */
  gap?: number;
  /** Cross-hatch adds a second perpendicular pass (default: false) */
  crossHatch?: boolean;
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * FNV-1a 32-bit string hash to convert any label/ID into a reproducible integer seed.
 */
export function hashSeed(seed: string | number = "inkwell"): number {
  if (typeof seed === "number" && Number.isFinite(seed)) {
    return (Math.abs(Math.floor(seed)) || 1) >>> 0;
  }
  const str = String(seed);
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1;
}

/**
 * Mulberry32 deterministic PRNG returning floats in [0, 1).
 */
export function createPrng(seed: string | number = "inkwell"): () => number {
  let state = hashSeed(seed);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fmt(n: number): string {
  return Number.isFinite(n) ? n.toFixed(2) : "0";
}

function jitter(rand: () => number, amount: number): number {
  return (rand() * 2 - 1) * amount;
}

/**
 * Generates a single bowed cubic Bézier stroke between two points.
 */
function buildSingleLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  rand: () => number,
  roughness: number,
  bowing: number,
  overshoot: number,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.001) return "";

  const ux = dx / len;
  const uy = dy / len;
  // Perpendicular unit vector
  const px = -uy;
  const py = ux;

  // Scale jitter down smoothly for very short lines
  const lengthFactor = Math.min(1, len / 180);
  const maxOffset = Math.min(roughness * 1.45, len * 0.08);
  const bowAmp = bowing * roughness * (0.65 + lengthFactor * 1.15);

  const sx = x1 - ux * overshoot + jitter(rand, maxOffset * 0.75);
  const sy = y1 - uy * overshoot + jitter(rand, maxOffset * 0.75);
  const ex = x2 + ux * overshoot + jitter(rand, maxOffset * 0.75);
  const ey = y2 + uy * overshoot + jitter(rand, maxOffset * 0.75);

  // Control points near 36% and 72% with slight natural wrist asymmetry & start/end micro-taper
  const diverge = (rand() * 2 - 1) * bowAmp;
  const wristSkew = (rand() * 2 - 1) * bowAmp * 0.28;
  const t1 = 0.34 + rand() * 0.14;
  const t2 = 0.66 + rand() * 0.16;

  const c1x = sx + (ex - sx) * t1 + px * (diverge + wristSkew) + jitter(rand, maxOffset * 0.62);
  const c1y = sy + (ey - sy) * t1 + py * (diverge + wristSkew) + jitter(rand, maxOffset * 0.62);
  const c2x = sx + (ex - sx) * t2 + px * (diverge * 0.72 - wristSkew * 0.5) + jitter(rand, maxOffset * 0.62);
  const c2y = sy + (ey - sy) * t2 + py * (diverge * 0.72 - wristSkew * 0.5) + jitter(rand, maxOffset * 0.62);

  return `M ${fmt(sx)} ${fmt(sy)} C ${fmt(c1x)} ${fmt(c1y)}, ${fmt(c2x)} ${fmt(c2y)}, ${fmt(ex)} ${fmt(ey)}`;
}

/**
 * Generates a sketchy hand-drawn line (primary stroke + optional overlapping ghost stroke).
 */
export function sketchLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  options: SketchOptions = {},
): { primary: string; secondary: string } {
  const {
    seed = "line",
    roughness = 1.15,
    bowing = 1,
    doubleStroke = true,
    overshoot = 0,
  } = options;
  const rand = createPrng(seed);
  const primary = buildSingleLine(x1, y1, x2, y2, rand, roughness, bowing, overshoot);
  const secondary = doubleStroke
    ? buildSingleLine(x1, y1, x2, y2, rand, roughness * 1.1, bowing * 1.15, overshoot * 0.45)
    : "";
  return { primary, secondary };
}

/**
 * Generates a hand-drawn rectangle with optional corner radius & architectural overshoots.
 */
export function sketchRect(
  x: number,
  y: number,
  width: number,
  height: number,
  options: SketchOptions & { radius?: number } = {},
): { primary: string; secondary: string } {
  const {
    seed = "rect",
    roughness = 1.15,
    bowing = 1,
    doubleStroke = true,
    overshoot = 0,
    radius = 0,
  } = options;
  const rand = createPrng(seed);
  const r = Math.max(0, Math.min(radius, width / 2 - 2, height / 2 - 2));

  const buildPass = (rScale: number, oScale: number): string => {
    const rr = roughness * rScale;
    const ov = overshoot * oScale;
    if (r <= 1.5) {
      const top = buildSingleLine(x, y, x + width, y, rand, rr, bowing, ov);
      const right = buildSingleLine(x + width, y, x + width, y + height, rand, rr, bowing, ov);
      const bottom = buildSingleLine(x + width, y + height, x, y + height, rand, rr, bowing, ov);
      const left = buildSingleLine(x, y + height, x, y, rand, rr, bowing, ov);
      return [top, right, bottom, left].join(" ");
    }

    // Organic rounded rectangle via 8-point perimeter curve
    const j = (s = 1) => jitter(rand, rr * 1.05 * s);
    const x0 = x;
    const y0 = y;
    const x1 = x + width;
    const y1 = y + height;

    const p0x = x0 + r + j(0.6);
    const p0y = y0 + j(0.6);
    const p1x = x1 - r + j(0.6);
    const p1y = y0 + j(0.6);
    const p2x = x1 + j(0.6);
    const p2y = y0 + r + j(0.6);
    const p3x = x1 + j(0.6);
    const p3y = y1 - r + j(0.6);
    const p4x = x1 - r + j(0.6);
    const p4y = y1 + j(0.6);
    const p5x = x0 + r + j(0.6);
    const p5y = y1 + j(0.6);
    const p6x = x0 + j(0.6);
    const p6y = y1 - r + j(0.6);
    const p7x = x0 + j(0.6);
    const p7y = y0 + r + j(0.6);

    const bowH = (rand() * 2 - 1) * bowing * rr * 0.9;
    const bowV = (rand() * 2 - 1) * bowing * rr * 0.9;

    return [
      `M ${fmt(p0x)} ${fmt(p0y)}`,
      `Q ${fmt((p0x + p1x) / 2)} ${fmt(y0 + bowH)} ${fmt(p1x)} ${fmt(p1y)}`,
      `Q ${fmt(x1 + j(0.4))} ${fmt(y0 + j(0.4))} ${fmt(p2x)} ${fmt(p2y)}`,
      `Q ${fmt(x1 + bowV)} ${fmt((p2y + p3y) / 2)} ${fmt(p3x)} ${fmt(p3y)}`,
      `Q ${fmt(x1 + j(0.4))} ${fmt(y1 + j(0.4))} ${fmt(p4x)} ${fmt(p4y)}`,
      `Q ${fmt((p4x + p5x) / 2)} ${fmt(y1 - bowH)} ${fmt(p5x)} ${fmt(p5y)}`,
      `Q ${fmt(x0 + j(0.4))} ${fmt(y1 + j(0.4))} ${fmt(p6x)} ${fmt(p6y)}`,
      `Q ${fmt(x0 - bowV)} ${fmt((p6y + p7y) / 2)} ${fmt(p7x)} ${fmt(p7y)}`,
      `Q ${fmt(x0 + j(0.4))} ${fmt(y0 + j(0.4))} ${fmt(p0x + j(0.7))} ${fmt(p0y + j(0.7))}`,
    ].join(" ");
  };

  const primary = buildPass(1, 1);
  const secondary = doubleStroke ? buildPass(1.18, 0.4) : "";
  return { primary, secondary };
}

/**
 * Generates an organic hand-drawn ellipse / circle with overlapping tail ends.
 */
export function sketchEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  options: SketchOptions = {},
): { primary: string; secondary: string } {
  const {
    seed = "ellipse",
    roughness = 1.15,
    doubleStroke = true,
  } = options;
  const rand = createPrng(seed);

  const buildLoop = (rScale: number, steps = 14): string => {
    const rr = roughness * rScale;
    const pts: Point2D[] = [];
    const startAngle = rand() * Math.PI * 2;
    const overlap = 0.22; // Slight natural pen overlap at closure

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = startAngle + t * (Math.PI * 2 + overlap);
      const radJitterX = 1 + jitter(rand, Math.min(0.08, (rr * 1.4) / Math.max(rx, 12)));
      const radJitterY = 1 + jitter(rand, Math.min(0.08, (rr * 1.4) / Math.max(ry, 12)));
      pts.push({
        x: cx + Math.cos(angle) * rx * radJitterX + jitter(rand, rr * 0.55),
        y: cy + Math.sin(angle) * ry * radJitterY + jitter(rand, rr * 0.55),
      });
    }

    if (pts.length < 3) return "";
    const parts: string[] = [`M ${fmt(pts[0].x)} ${fmt(pts[0].y)}`];
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      parts.push(`Q ${fmt(pts[i].x)} ${fmt(pts[i].y)} ${fmt(mx)} ${fmt(my)}`);
    }
    const last = pts[pts.length - 1];
    parts.push(`L ${fmt(last.x)} ${fmt(last.y)}`);
    return parts.join(" ");
  };

  const primary = buildLoop(1);
  const secondary = doubleStroke ? buildLoop(1.15) : "";
  return { primary, secondary };
}

/**
 * Generates deterministic diagonal or cross-hatch hachure strokes inside a rectangular area.
 * Uses rotated scanline clipping so hatching aligns cleanly to any angle.
 */
export function sketchHachureRect(
  x: number,
  y: number,
  width: number,
  height: number,
  options: HachureOptions = {},
): string {
  const {
    seed = "hachure",
    roughness = 0.9,
    bowing = 0.85,
    angle = -42,
    gap = 7,
    crossHatch = false,
  } = options;

  const rand = createPrng(seed);
  const safeGap = Math.max(3, gap);
  const cx = x + width / 2;
  const cy = y + height / 2;

  const corners: Point2D[] = [
    { x, y },
    { x: x + width, y },
    { x: x + width, y: y + height },
    { x, y: y + height },
  ];

  const renderPass = (deg: number): string[] => {
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const rot = (p: Point2D): Point2D => ({
      x: cx + (p.x - cx) * cos - (p.y - cy) * sin,
      y: cy + (p.x - cx) * sin + (p.y - cy) * cos,
    });
    const inv = (p: Point2D): Point2D => ({
      x: cx + (p.x - cx) * cos + (p.y - cy) * sin,
      y: cy - (p.x - cx) * sin + (p.y - cy) * cos,
    });

    const poly = corners.map(rot);
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of poly) {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    const segments: string[] = [];
    for (let sy = minY + safeGap * 0.6; sy < maxY; sy += safeGap) {
      const xs: number[] = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        if ((a.y <= sy && b.y > sy) || (b.y <= sy && a.y > sy)) {
          const t = (sy - a.y) / (b.y - a.y);
          xs.push(a.x + t * (b.x - a.x));
        }
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const p1 = inv({ x: xs[i], y: sy });
        const p2 = inv({ x: xs[i + 1], y: sy });
        segments.push(buildSingleLine(p1.x, p1.y, p2.x, p2.y, rand, roughness * 0.7, bowing * 0.7, 0));
      }
    }
    return segments;
  };

  const paths = renderPass(angle);
  if (crossHatch) {
    paths.push(...renderPass(angle + 86));
  }
  return paths.join(" ");
}

/**
 * Generates an organic hand-drawn underline wave, double chalk stroke, highlighter swipe, or brush arc.
 */
export function sketchUnderline(
  width: number,
  height = 12,
  style: "wavy" | "double" | "arc" | "brush" | "chalk-double" | "highlighter" = "arc",
  options: SketchOptions = {},
): string {
  const { seed = "underline", roughness = 1.0 } = options;
  const rand = createPrng(seed);
  const midY = height * 0.6;

  if (style === "wavy") {
    const waves = Math.max(4, Math.round(width / 18));
    const step = width / waves;
    const amp = Math.min(height * 0.28, 3.6);
    let d = `M 2 ${fmt(midY)}`;
    for (let i = 0; i < waves; i++) {
      const x1 = i * step + step * 0.5;
      const y1 = midY + (i % 2 === 0 ? -amp : amp) + jitter(rand, roughness * 0.6);
      const x2 = Math.min(width - 2, (i + 1) * step);
      const y2 = midY + jitter(rand, roughness * 0.5);
      d += ` Q ${fmt(x1)} ${fmt(y1)} ${fmt(x2)} ${fmt(y2)}`;
    }
    return d;
  }

  if (style === "double") {
    const l1 = buildSingleLine(2, midY - 1.5, width - 2, midY - 1.8, rand, roughness, 1.1, 0);
    const l2 = buildSingleLine(4, midY + 2.5, width - 5, midY + 2.1, rand, roughness * 1.15, 0.9, 0);
    return `${l1} ${l2}`;
  }

  if (style === "chalk-double") {
    // Twin offset chalk strokes (long top stroke + slightly shorter lower reinforcement)
    const l1 = buildSingleLine(2, midY - 2.1, width - 2, midY - 2.6, rand, roughness * 1.2, 0.9, 0);
    const l2 = buildSingleLine(width * 0.08, midY + 2.4, width * 0.9, midY + 1.9, rand, roughness * 1.1, 0.75, 0);
    return `${l1} ${l2}`;
  }

  if (style === "highlighter") {
    // Soft angled organic marker sweep under text
    const sy = midY + 1.2 + jitter(rand, roughness * 0.4);
    const cy = midY - 1.1 + jitter(rand, roughness * 0.7);
    const ey = midY - 0.6 + jitter(rand, roughness * 0.4);
    return `M 3 ${fmt(sy)} Q ${fmt(width * 0.48)} ${fmt(cy)} ${fmt(width - 3)} ${fmt(ey)}`;
  }

  if (style === "brush") {
    const cy = midY - 1.5 + jitter(rand, roughness * 0.8);
    return `M 2 ${fmt(midY + 1.5)} Q ${fmt(width * 0.45)} ${fmt(cy - 2.2)} ${fmt(width - 2)} ${fmt(midY - 0.5)}`;
  }

  // Default "arc"
  const arch = -(height * 0.24) + jitter(rand, roughness * 0.5);
  return `M 2 ${fmt(midY + 1)} Q ${fmt(width * 0.52)} ${fmt(midY + arch)} ${fmt(width - 2)} ${fmt(midY + 0.5)}`;
}

/**
 * Generates an expressive hand-circled emphasis loop (1.12 turns with organic spiral entry/tail)
 * ideal for circling active tabs, callout metrics, or editorial annotations.
 */
export function sketchCircleLoop(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  options: SketchOptions = {},
): { primary: string; secondary: string } {
  const {
    seed = "circle-loop",
    roughness = 1.15,
    doubleStroke = true,
  } = options;
  const rand = createPrng(seed);

  const buildSpiral = (rScale: number, turns: number, steps = 18): string => {
    const rr = roughness * rScale;
    const pts: Point2D[] = [];
    const startAngle = -Math.PI * 0.68 + jitter(rand, 0.22);

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = startAngle + t * Math.PI * 2 * turns;
      // Gentle outward spiral at tail mimics natural pen lift
      const tailLift = t > 0.85 ? (t - 0.85) * 0.36 : 0;
      const jx = 1 + tailLift + jitter(rand, Math.min(0.08, (rr * 1.4) / Math.max(rx, 14)));
      const jy = 1 + tailLift * 0.7 + jitter(rand, Math.min(0.09, (rr * 1.4) / Math.max(ry, 10)));
      pts.push({
        x: cx + Math.cos(angle) * rx * jx + jitter(rand, rr * 0.55),
        y: cy + Math.sin(angle) * ry * jy + jitter(rand, rr * 0.45),
      });
    }

    if (pts.length < 3) return "";
    const parts: string[] = [`M ${fmt(pts[0].x)} ${fmt(pts[0].y)}`];
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      parts.push(`Q ${fmt(pts[i].x)} ${fmt(pts[i].y)} ${fmt(mx)} ${fmt(my)}`);
    }
    const last = pts[pts.length - 1];
    parts.push(`L ${fmt(last.x)} ${fmt(last.y)}`);
    return parts.join(" ");
  };

  const primary = buildSpiral(1, 1.12, 18);
  const secondary = doubleStroke ? buildSpiral(1.18, 1.04, 15) : "";
  return { primary, secondary };
}

/**
 * Generates an organic curved arrow path + arrowhead between two points (ideal for SketchFlowchart).
 */
export function sketchArrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  options: SketchOptions & { curve?: number; headSize?: number } = {},
): { shaft: string; head: string } {
  const {
    seed = "arrow",
    roughness = 1.0,
    curve = 22,
    headSize = 10,
  } = options;
  const rand = createPrng(seed);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const mx = (x1 + x2) / 2 + nx * curve + jitter(rand, roughness * 1.8);
  const my = (y1 + y2) / 2 + ny * curve + jitter(rand, roughness * 1.8);

  const shaft = `M ${fmt(x1)} ${fmt(y1)} Q ${fmt(mx)} ${fmt(my)} ${fmt(x2)} ${fmt(y2)}`;

  // Tangent at end of quadratic curve points from (mx, my) -> (x2, y2)
  const angle = Math.atan2(y2 - my, x2 - mx);
  const spread = 0.48;
  const a1x = x2 - Math.cos(angle - spread) * headSize + jitter(rand, roughness * 0.5);
  const a1y = y2 - Math.sin(angle - spread) * headSize + jitter(rand, roughness * 0.5);
  const a2x = x2 - Math.cos(angle + spread) * headSize + jitter(rand, roughness * 0.5);
  const a2y = y2 - Math.sin(angle + spread) * headSize + jitter(rand, roughness * 0.5);

  const head = `M ${fmt(a1x)} ${fmt(a1y)} L ${fmt(x2)} ${fmt(y2)} L ${fmt(a2x)} ${fmt(a2y)}`;
  return { shaft, head };
}

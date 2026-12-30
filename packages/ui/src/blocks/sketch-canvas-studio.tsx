/**
 * @registry name="sketch-canvas-studio" type="block" title="SketchCanvasStudio" description="Signature Studio #1: Interactive hand-drawn freehand & flowchart sketchbook with Ink, Graphite, Watercolor Brush & Chalk tools plus SVG export." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/tabs";
import { BrushIcon, DownloadIcon, FountainPenIcon, RefreshIcon, TrashIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { SketchFlowchart } from "./sketch-flowchart";

interface FreehandStroke {
  id: number;
  points: { x: number; y: number }[];
  color: string;
  width: number;
  tool: "ink" | "watercolor" | "chalk";
}

const STUDIO_COLORS = [
  { name: "Sumi Ink", value: "#1c1917" },
  { name: "Vermilion", value: "#c03221" },
  { name: "Indigo", value: "#234e52" },
  { name: "Ochre", value: "#d49b27" },
  { name: "Cobalt", value: "#1f5a8a" },
  { name: "Chalk Cream", value: "#f3f0e6" },
];

function smoothPointsToPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} l 0.1 0.1`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export interface SketchCanvasStudioProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

export function SketchCanvasStudio({ locale = "en", className, ...props }: SketchCanvasStudioProps) {
  const { playSound } = useInkwell();
  const svgRef = React.useRef<SVGSVGElement>(null);
  const [tool, setTool] = React.useState<"ink" | "watercolor" | "chalk">("ink");
  const [color, setColor] = React.useState("#1c1917");
  const [strokeW, setStrokeW] = React.useState(3);
  const [strokes, setStrokes] = React.useState<FreehandStroke[]>([
    {
      id: 1,
      tool: "watercolor",
      color: "#234e52",
      width: 14,
      points: [
        { x: 90, y: 185 },
        { x: 185, y: 145 },
        { x: 295, y: 165 },
        { x: 420, y: 120 },
        { x: 530, y: 155 },
      ],
    },
    {
      id: 2,
      tool: "ink",
      color: "#c03221",
      width: 3,
      points: [
        { x: 110, y: 130 },
        { x: 150, y: 78 },
        { x: 192, y: 132 },
        { x: 245, y: 84 },
        { x: 295, y: 128 },
      ],
    },
  ]);
  const [drawingId, setDrawingId] = React.useState<number | null>(null);

  const vi = locale === "vi";

  const getPt = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 640,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 270,
    };
  };

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const pt = getPt(e);
    const id = Date.now();
    setDrawingId(id);
    setStrokes((prev) => [
      ...prev,
      {
        id,
        tool,
        color,
        width: tool === "watercolor" ? strokeW * 4 : strokeW,
        points: [pt],
      },
    ]);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    playSound(tool === "watercolor" ? "brush" : tool === "chalk" ? "chalk" : "nib");
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (drawingId === null) return;
    const pt = getPt(e);
    setStrokes((prev) =>
      prev.map((s) => (s.id === drawingId ? { ...s, points: [...s.points, pt] } : s)),
    );
  };

  const onUp = () => setDrawingId(null);

  const exportFreehand = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inkwell-sketch.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    playSound("success");
  };

  return (
    <div className={cn("ink-frame p-5 space-y-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="ink-font-display text-xl font-semibold">
            {vi ? "Xưởng Phác Thảo & Sơ Đồ Vẽ Tay" : "Sketch & Flowchart Canvas Studio"}
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Vẽ tự do bằng bút mực, cọ màu nước, phấn hoặc dựng sơ đồ tư duy hữu cơ xuất SVG."
              : "Draw freehand with fountain ink, watercolor brush, or chalk — or arrange an interactive hand-drawn flowchart."}
          </p>
        </div>
        <Badge variant="wash">{vi ? "Xưởng #1" : "Studio #1"}</Badge>
      </div>

      <Tabs defaultValue="flowchart">
        <TabsList>
          <TabsTrigger value="flowchart">
            <FountainPenIcon size={15} />
            {vi ? "Sơ đồ tư duy" : "Interactive Flowchart"}
          </TabsTrigger>
          <TabsTrigger value="freehand">
            <BrushIcon size={15} />
            {vi ? "Bảng vẽ tự do" : "Freehand Sketchpad"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flowchart">
          <SketchFlowchart
            labels={
              vi
                ? {
                    addNodePlaceholder: "Ý tưởng nhánh mới...",
                    addNodeButton: "Thêm nút",
                    exportSvg: "Xuất SVG",
                    reset: "Đặt lại",
                    hint: "Kéo thả bất kỳ nút nào · Chọn nút để nối nhánh mới · Xuất vector SVG sạch.",
                  }
                : undefined
            }
          />
        </TabsContent>

        <TabsContent value="freehand" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ink", "watercolor", "chalk"] as const).map((t) => (
                <Button
                  key={t}
                  size="sm"
                  variant={tool === t ? "primary" : "outline"}
                  onClick={() => setTool(t)}
                >
                  {t === "ink"
                    ? vi ? "Bút mực" : "Ink Pen"
                    : t === "watercolor"
                      ? vi ? "Cọ màu nước" : "Watercolor"
                      : vi ? "Phấn mềm" : "Chalk"}
                </Button>
              ))}
              <div className="ml-2 flex items-center gap-1.5">
                {STUDIO_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => setColor(c.value)}
                    className={cn(
                      "h-6 w-6 cursor-pointer rounded-full border-2 transition-transform",
                      color === c.value ? "scale-115 border-[var(--ink-accent)]" : "border-[var(--ink-border)]",
                    )}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <span>{vi ? "Nét" : "Size"}</span>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={strokeW}
                  onChange={(e) => setStrokeW(Number(e.target.value))}
                  className="w-16 accent-[var(--ink-accent)]"
                />
              </label>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                disabled={strokes.length === 0}
              >
                <RefreshIcon size={14} />
              </Button>
              <Button size="sm" variant="outline" onClick={() => setStrokes([])}>
                <TrashIcon size={14} />
              </Button>
              <Button size="sm" variant="wash" onClick={exportFreehand}>
                <DownloadIcon size={14} /> SVG
              </Button>
            </div>
          </div>

          <div className="ink-inset overflow-hidden bg-[var(--ink-surface)]">
            <svg
              ref={svgRef}
              viewBox="0 0 640 270"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerLeave={onUp}
              className="block h-auto w-full cursor-crosshair select-none touch-none"
            >
              {strokes.map((s) => (
                <path
                  key={s.id}
                  d={smoothPointsToPath(s.points)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.width}
                  strokeOpacity={s.tool === "watercolor" ? 0.34 : s.tool === "chalk" ? 0.8 : 0.95}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={
                    s.tool === "watercolor"
                      ? "url(#inkwell-watercolor-edge)"
                      : s.tool === "chalk"
                        ? "url(#inkwell-chalk-dust)"
                        : undefined
                  }
                />
              ))}
            </svg>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

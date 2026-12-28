/**
 * @registry name="sketch-flowchart" type="block" title="SketchFlowchart" description="Interactive hand-drawn mindmap and flowchart canvas with deterministic rough nodes, curved ink arrows, dragging, node creation, and SVG export." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { DownloadIcon, PlusIcon, RefreshIcon, TrashIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { sketchArrow, sketchEllipse, sketchHachureRect, sketchRect } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface FlowchartNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  shape?: "rect" | "pill" | "ellipse";
  tone?: "accent" | "secondary" | "paper";
}

export interface FlowchartEdge {
  from: string;
  to: string;
  label?: string;
}

export interface SketchFlowchartProps extends React.HTMLAttributes<HTMLDivElement> {
  initialNodes?: FlowchartNode[];
  initialEdges?: FlowchartEdge[];
  height?: number;
  interactive?: boolean;
  labels?: {
    addNodePlaceholder?: string;
    addNodeButton?: string;
    exportSvg?: string;
    reset?: string;
    hint?: string;
  };
}

const DEFAULT_NODES: FlowchartNode[] = [
  { id: "idea", label: "Spark & Research", x: 40, y: 118, w: 150, h: 58, shape: "rect", tone: "accent" },
  { id: "sketch", label: "Organic Sketch", x: 255, y: 42, w: 148, h: 56, shape: "rect", tone: "paper" },
  { id: "pigment", label: "Pigment & Craft", x: 255, y: 192, w: 152, h: 56, shape: "ellipse", tone: "secondary" },
  { id: "ship", label: "Living UI", x: 472, y: 118, w: 136, h: 58, shape: "rect", tone: "accent" },
];

const DEFAULT_EDGES: FlowchartEdge[] = [
  { from: "idea", to: "sketch", label: "nib" },
  { from: "idea", to: "pigment", label: "wash" },
  { from: "sketch", to: "ship" },
  { from: "pigment", to: "ship" },
];

export function SketchFlowchart({
  initialNodes = DEFAULT_NODES,
  initialEdges = DEFAULT_EDGES,
  height = 300,
  interactive = true,
  labels,
  className,
  ...props
}: SketchFlowchartProps) {
  const { roughnessValue, playSound } = useInkwell();
  const svgRef = React.useRef<SVGSVGElement>(null);
  const [nodes, setNodes] = React.useState<FlowchartNode[]>(initialNodes);
  const [edges, setEdges] = React.useState<FlowchartEdge[]>(initialEdges);
  const [selectedId, setSelectedId] = React.useState<string>(initialNodes[0]?.id ?? "");
  const [newLabel, setNewLabel] = React.useState("");
  const [dragging, setDragging] = React.useState<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const viewW = 660;
  const viewH = Math.max(260, height);

  const clientToSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * viewW,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * viewH,
    };
  };

  const handlePointerDown = (e: React.PointerEvent, node: FlowchartNode) => {
    if (!interactive) return;
    const pt = clientToSvg(e.clientX, e.clientY);
    setSelectedId(node.id);
    setDragging({ id: node.id, offsetX: pt.x - node.x, offsetY: pt.y - node.y });
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const pt = clientToSvg(e.clientX, e.clientY);
    setNodes((prev) =>
      prev.map((n) =>
        n.id === dragging.id
          ? {
              ...n,
              x: Math.max(12, Math.min(viewW - (n.w ?? 140) - 12, Math.round(pt.x - dragging.offsetX))),
              y: Math.max(12, Math.min(viewH - (n.h ?? 56) - 12, Math.round(pt.y - dragging.offsetY))),
            }
          : n,
      ),
    );
  };

  const handlePointerUp = () => {
    if (dragging) setDragging(null);
  };

  const addNode = () => {
    const label = newLabel.trim() || `Node ${nodes.length + 1}`;
    const id = `n-${Date.now()}`;
    const parent = nodes.find((n) => n.id === selectedId) ?? nodes[nodes.length - 1];
    const nx = parent ? Math.min(viewW - 155, Math.max(20, parent.x + 150)) : 80;
    const ny = parent ? Math.min(viewH - 72, Math.max(20, parent.y + (nodes.length % 2 === 0 ? -55 : 55))) : 100;
    const created: FlowchartNode = {
      id,
      label,
      x: nx,
      y: ny,
      w: 142,
      h: 54,
      shape: nodes.length % 3 === 0 ? "ellipse" : "rect",
      tone: nodes.length % 2 === 0 ? "paper" : "secondary",
    };
    setNodes((prev) => [...prev, created]);
    if (parent) {
      setEdges((prev) => [...prev, { from: parent.id, to: id }]);
    }
    setSelectedId(id);
    setNewLabel("");
    playSound("nib");
  };

  const removeSelected = () => {
    if (!selectedId || nodes.length <= 1) return;
    setNodes((prev) => prev.filter((n) => n.id !== selectedId));
    setEdges((prev) => prev.filter((e) => e.from !== selectedId && e.to !== selectedId));
    setSelectedId(nodes.find((n) => n.id !== selectedId)?.id ?? "");
    playSound("chalk");
  };

  const resetGraph = () => {
    setNodes(initialNodes);
    setEdges(initialEdges);
    setSelectedId(initialNodes[0]?.id ?? "");
    playSound("page");
  };

  const exportSvg = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inkwell-flowchart.svg";
    a.click();
    URL.revokeObjectURL(url);
    playSound("success");
  };

  const nodeMap = React.useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  return (
    <div className={cn("ink-frame overflow-hidden p-4 space-y-3", className)} {...props}>
      {interactive ? (
        <div className="flex flex-wrap items-center gap-2">
          <Input
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addNode();
            }}
            placeholder={labels?.addNodePlaceholder ?? "New branch idea..."}
            className="h-9 max-w-xs flex-1"
          />
          <Button size="sm" variant="primary" onClick={addNode}>
            <PlusIcon size={14} />
            {labels?.addNodeButton ?? "Add Node"}
          </Button>
          <Button size="sm" variant="outline" onClick={removeSelected} disabled={nodes.length <= 1}>
            <TrashIcon size={14} />
          </Button>
          <Button size="sm" variant="outline" onClick={resetGraph}>
            <RefreshIcon size={14} />
            {labels?.reset ?? "Reset"}
          </Button>
          <Button size="sm" variant="wash" onClick={exportSvg}>
            <DownloadIcon size={14} />
            {labels?.exportSvg ?? "SVG"}
          </Button>
        </div>
      ) : null}

      <div className="ink-inset relative overflow-hidden bg-[var(--ink-bg)]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewW} ${viewH}`}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="block h-auto w-full select-none touch-none"
        >
          {/* Edges */}
          {edges.map((edge, idx) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const aw = a.w ?? 140;
            const ah = a.h ?? 56;
            const bw = b.w ?? 140;
            const bh = b.h ?? 56;
            const x1 = a.x + aw / 2;
            const y1 = a.y + ah / 2;
            const x2 = b.x + bw / 2;
            const y2 = b.y + bh / 2;
            const angle = Math.atan2(y2 - y1, x2 - x1);
            const sx = x1 + Math.cos(angle) * (aw * 0.45);
            const sy = y1 + Math.sin(angle) * (ah * 0.45);
            const ex = x2 - Math.cos(angle) * (bw * 0.48);
            const ey = y2 - Math.sin(angle) * (bh * 0.48);
            const arrow = sketchArrow(sx, sy, ex, ey, {
              seed: `edge-${edge.from}-${edge.to}-${idx}`,
              roughness: roughnessValue * 0.85,
              curve: idx % 2 === 0 ? 18 : -16,
            });
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={arrow.shaft}
                  fill="none"
                  stroke="var(--ink-border)"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                />
                <path
                  d={arrow.head}
                  fill="none"
                  stroke="var(--ink-border)"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {edge.label ? (
                  <text
                    x={(sx + ex) / 2}
                    y={(sy + ey) / 2 - 8}
                    textAnchor="middle"
                    fill="var(--ink-muted)"
                    fontSize="11"
                    fontFamily="var(--ink-font-hand)"
                  >
                    {edge.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const w = node.w ?? 140;
            const h = node.h ?? 56;
            const isSel = node.id === selectedId;
            const shapePaths =
              node.shape === "ellipse"
                ? sketchEllipse(node.x + w / 2, node.y + h / 2, w / 2, h / 2, {
                    seed: node.id,
                    roughness: roughnessValue * 0.9,
                  })
                : sketchRect(node.x, node.y, w, h, {
                    seed: node.id,
                    roughness: roughnessValue * 0.9,
                    radius: 10,
                  });
            const hatch = sketchHachureRect(node.x + 5, node.y + 5, w - 10, h - 10, {
              seed: `${node.id}-h`,
              gap: 9,
              roughness: roughnessValue * 0.6,
            });
            const tint =
              node.tone === "accent"
                ? "var(--ink-wash-a)"
                : node.tone === "secondary"
                  ? "var(--ink-wash-b)"
                  : "var(--ink-surface)";

            return (
              <g
                key={node.id}
                onPointerDown={(e) => handlePointerDown(e, node)}
                style={{ cursor: interactive ? "grab" : "default" }}
              >
                {node.shape === "ellipse" ? (
                  <ellipse
                    cx={node.x + w / 2}
                    cy={node.y + h / 2}
                    rx={w / 2 - 2}
                    ry={h / 2 - 2}
                    fill="var(--ink-surface)"
                  />
                ) : (
                  <rect
                    x={node.x + 2}
                    y={node.y + 2}
                    width={w - 4}
                    height={h - 4}
                    rx="10"
                    fill="var(--ink-surface)"
                  />
                )}
                {node.tone !== "paper" ? (
                  <path d={hatch} fill="none" stroke={tint} strokeWidth="5" strokeLinecap="round" />
                ) : null}
                <path
                  d={shapePaths.primary}
                  fill="none"
                  stroke={isSel ? "var(--ink-accent)" : "var(--ink-border)"}
                  strokeWidth={isSel ? 2.6 : 1.9}
                  strokeLinecap="round"
                />
                {shapePaths.secondary ? (
                  <path
                    d={shapePaths.secondary}
                    fill="none"
                    stroke={isSel ? "var(--ink-accent)" : "var(--ink-border)"}
                    strokeOpacity="0.45"
                    strokeWidth="1.1"
                  />
                ) : null}
                <text
                  x={node.x + w / 2}
                  y={node.y + h / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="var(--ink-fg)"
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="var(--ink-font-display)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {interactive ? (
        <p className="ink-font-hand text-xs text-[var(--ink-muted)]">
          {labels?.hint ?? "Drag any node to rearrange · Select a node and add branches · Export crisp vector SVG."}
        </p>
      ) : null}
    </div>
  );
}

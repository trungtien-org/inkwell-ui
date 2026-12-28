/**
 * @registry name="template-brainstorm-workspace" type="block" title="TemplateBrainstormWorkspace" description="Full-App Template #3: Creative Mindmap & AI Brainstorm Workspace combining interactive SketchFlowchart, AI sketchbook assistant notes, and margin pinboard." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { ArrowRightIcon, SparkleIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { MarginNote } from "./doodle-annotations";
import { SketchFlowchart, type FlowchartEdge, type FlowchartNode } from "./sketch-flowchart";

interface BrainstormMessage {
  id: string;
  role: "user" | "muse";
  text: string;
}

export interface TemplateBrainstormWorkspaceProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

const FLOW_NODES_EN: FlowchartNode[] = [
  { id: "brief", label: "Product Brief", x: 30, y: 112, w: 144, h: 54, shape: "rect", tone: "accent" },
  { id: "story", label: "Visual Story", x: 240, y: 38, w: 142, h: 52, shape: "ellipse", tone: "secondary" },
  { id: "proto", label: "Paper Prototype", x: 240, y: 184, w: 152, h: 54, shape: "rect", tone: "paper" },
  { id: "launch", label: "Crafted Launch", x: 465, y: 112, w: 150, h: 54, shape: "rect", tone: "accent" },
];

const FLOW_NODES_VI: FlowchartNode[] = [
  { id: "brief", label: "Ý Tưởng Gốc", x: 30, y: 112, w: 144, h: 54, shape: "rect", tone: "accent" },
  { id: "story", label: "Kể Chuyện Hình", x: 240, y: 38, w: 148, h: 52, shape: "ellipse", tone: "secondary" },
  { id: "proto", label: "Phác Thảo Giấy", x: 240, y: 184, w: 152, h: 54, shape: "rect", tone: "paper" },
  { id: "launch", label: "Ra Mắt Sản Phẩm", x: 465, y: 112, w: 156, h: 54, shape: "rect", tone: "accent" },
];

const FLOW_EDGES: FlowchartEdge[] = [
  { from: "brief", to: "story", label: "mood" },
  { from: "brief", to: "proto", label: "wire" },
  { from: "story", to: "launch" },
  { from: "proto", to: "launch" },
];

export function TemplateBrainstormWorkspace({
  locale = "en",
  className,
  ...props
}: TemplateBrainstormWorkspaceProps) {
  const vi = locale === "vi";
  const { playSound } = useInkwell();
  const [prompt, setPrompt] = React.useState("");
  const [messages, setMessages] = React.useState<BrainstormMessage[]>(() =>
    vi
      ? [
          {
            id: "m1",
            role: "muse",
            text: "Chào mừng tới bàn phác thảo! Hãy gõ một ý tưởng ứng dụng — mình sẽ gợi ý chất liệu hội họa và bố cục phù hợp.",
          },
        ]
      : [
          {
            id: "m1",
            role: "muse",
            text: "Welcome to the brainstorm desk! Drop a product idea and I'll suggest an art medium, palette, and component composition.",
          },
        ],
  );

  React.useEffect(() => {
    setMessages([
      {
        id: "m1",
        role: "muse",
        text: vi
          ? "Chào mừng tới bàn phác thảo! Hãy gõ một ý tưởng ứng dụng — mình sẽ gợi ý chất liệu hội họa và bố cục phù hợp."
          : "Welcome to the brainstorm desk! Drop a product idea and I'll suggest an art medium, palette, and component composition.",
      },
    ]);
  }, [vi]);

  const askMuse = (e: React.FormEvent) => {
    e.preventDefault();
    const q = prompt.trim();
    if (!q) return;
    playSound("nib");
    const reply = vi
      ? `Với "${q}", thử kết hợp chủ đề Watercolor hoặc Woodblock, dùng SketchBox cho các thẻ ý tưởng chính, WoodblockSeal làm huy hiệu xác thực, và SketchFlowchart để nhóm cùng vẽ luồng tương tác.`
      : `For "${q}", pair the Watercolor or Đông Hồ Woodblock medium with SketchBox cards, WoodblockSeal milestone stamps, and SketchFlowchart for collaborative mapping.`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: q },
      { id: `a-${Date.now() + 1}`, role: "muse", text: reply },
    ]);
    setPrompt("");
  };

  return (
    <div className={cn("ink-frame p-5 sm:p-6 space-y-5", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="secondary">
            <SparkleIcon size={12} /> {vi ? "Không Gian Sáng Tạo & AI" : "Mindmap & AI Brainstorm"}
          </Badge>
          <h3 className="ink-font-display mt-1.5 text-2xl font-bold">
            {vi ? "Bàn Sơ Đồ Tư Duy & Trợ Lý Phác Thảo" : "Creative Mindmap & AI Sketch Muse"}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SketchFlowchart
            key={locale}
            initialNodes={vi ? FLOW_NODES_VI : FLOW_NODES_EN}
            initialEdges={FLOW_EDGES}
            height={290}
            labels={
              vi
                ? {
                    addNodePlaceholder: "Thêm nhánh ý tưởng...",
                    addNodeButton: "Nối nhánh",
                    exportSvg: "Xuất SVG",
                    reset: "Đặt lại",
                    hint: "Kéo nút để sắp xếp · Bấm chọn nút rồi thêm nhánh mới.",
                  }
                : undefined
            }
          />
        </div>

        <div className="flex flex-col justify-between gap-3 ink-surface p-4 lg:col-span-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-dashed border-[var(--ink-border-subtle)] pb-2">
              <span className="ink-font-display text-sm font-semibold">
                {vi ? "Trợ lý Phác thảo (AI Muse)" : "AI Sketch Muse"}
              </span>
              <Badge variant="wash">MCP Ready</Badge>
            </div>
            <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "p-2.5 text-xs leading-relaxed [border-radius:var(--ink-radius-sm)]",
                    m.role === "user"
                      ? "ml-4 bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                      : "mr-2 border border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] text-[var(--ink-fg)]",
                  )}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <MarginNote>
              {vi
                ? "Kết nối trực tiếp MCP server của @inkwell-ui/cli để AI agent tự đọc token & component."
                : "Connect @inkwell-ui/cli mcp so AI agents inspect tokens, themes & blocks directly."}
            </MarginNote>
            <form onSubmit={askMuse} className="flex gap-2">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={vi ? "Gõ ý tưởng ứng dụng..." : "Ask for layout ideas..."}
                className="h-9 text-xs"
              />
              <Button type="submit" size="sm" variant="primary" aria-label="Send">
                <ArrowRightIcon size={14} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

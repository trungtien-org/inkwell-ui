import * as React from "react";
import {
  AiAgentCard,
  AppShell,
  AuthCard,
  Badge,
  Button,
  ComicPanel,
  ComicPanelGrid,
  ControlCenter,
  DataTable,
  DoodleCircle,
  DoodleConnector,
  DoodleUnderline,
  ExecutionTrace,
  ExportPanel,
  FlashcardDeck,
  FloatingDock,
  FocusTimer,
  FolderDeck,
  FullChat,
  HighlighterMark,
  IllustratedTimeline,
  InkCommandPalette,
  KanbanBoard,
  Leaderboard,
  LivingBotanicalCanvas,
  MarginNote,
  MarketingShowcase,
  NotificationCenter,
  PalettePicker,
  PaperTape,
  PricingTable,
  ProjectChecklist,
  PromptLibrary,
  Questionnaire,
  ScenicFooter,
  SealCrafterStudio,
  Sketch404,
  SketchAudioPlayer,
  SketchBox,
  SketchCanvasStudio,
  SketchChart,
  SketchFlowchart,
  SketchTerminal,
  SpeechBubble,
  StatBar,
  StickyNote,
  StorybookCallout,
  TemplateBrainstormWorkspace,
  TemplateEdTechLesson,
  TemplateSumiDevStudio,
  TemplateTravelJournal,
  UptimeHeatmap,
  WatercolorGalleryStudio,
  WatercolorWashCard,
  WeatherSketchCard,
  WindowFrame,
  WoodblockSeal,
} from "inkwell-ui";
import type { ShowcaseItemDef } from "../components/ShowcaseCard";

function CommandPaletteBlockDemo({ vi }: { vi: boolean }) {
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState<string | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" size="sm" onClick={() => setOpen(true)}>
        {vi ? "Mở InkCommandPalette" : "Open InkCommandPalette"}
      </Button>
      {picked ? <Badge variant="wash">Selected: {picked}</Badge> : null}
      <InkCommandPalette
        open={open}
        onOpenChange={setOpen}
        title={vi ? "Bảng Lệnh Sổ Phác Thảo" : "Sketchbook Command Palette"}
        items={[
          { id: "1", label: "Switch to Đông Hồ Woodblock", group: "Medium", onSelect: () => setPicked("Đông Hồ") },
          { id: "2", label: "Open Seal Crafter Studio", group: "Studio", onSelect: () => setPicked("Seal Crafter") },
          { id: "3", label: "Export Vector SVG", group: "Export", onSelect: () => setPicked("Export SVG") },
        ]}
      />
    </div>
  );
}

function SketchChartDemo({ vi }: { vi: boolean }) {
  const [variant, setVariant] = React.useState<"bar" | "line" | "area">("bar");
  const data = [
    { label: "Ink", value: 94 },
    { label: "Draft", value: 82 },
    { label: "Water", value: 96 },
    { label: "Đông Hồ", value: 99 },
    { label: "Chalk", value: 88 },
  ];
  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {(["bar", "line", "area"] as const).map((v) => (
          <Button
            key={v}
            size="sm"
            variant={variant === v ? "primary" : "outline"}
            onClick={() => setVariant(v)}
            className="h-7 px-2.5 text-xs capitalize"
          >
            {v}
          </Button>
        ))}
      </div>
      <SketchChart
        variant={variant}
        title={vi ? "Biểu đồ nét tay (Bar / Line / Area)" : "Deterministic SketchChart (Bar / Line / Area)"}
        data={data}
      />
    </div>
  );
}

export const BLOCKS_SHOWCASE_ITEMS: ShowcaseItemDef[] = [
  // === DATA & OPS (5) ===
  {
    slug: "stat-bar",
    kind: "block",
    category: "Data & Ops",
    categoryVi: "Dữ Liệu & Vận Hành",
    title: "StatBar",
    titleVi: "StatBar (Dải Chỉ Số KPI)",
    description: "KPI strip with AnimatedNumber counters, delta badges, and organic SVG ink sparklines.",
    descriptionVi: "Dải chỉ số KPI kèm số chạy mượt, nhãn biến động và biểu đồ đường nét tay.",
    span: "full",
    code: `<StatBar metrics={[{ id: "1", label: "Registry Items", value: 114, delta: "+12", sparkline: [24, 53, 79, 102, 114] }]} />`,
    render: (locale) => (
      <StatBar
        metrics={
          locale === "vi"
            ? [
                { id: "m1", label: "Mục Registry", value: 114, delta: "+12 mới", positive: true, sparkline: [24, 53, 79, 102, 114] },
                { id: "m2", label: "Chất Liệu", value: 10, suffix: " chế độ", delta: "5×2", positive: true, sparkline: [2, 4, 6, 8, 10] },
                { id: "m3", label: "Icon Vẽ Tay", value: 65, delta: "+20", positive: true, sparkline: [20, 32, 45, 55, 65] },
                { id: "m4", label: "Pixel Art", value: 0, suffix: "%", delta: "nghiêm ngặt", positive: true, sparkline: [0, 0, 0, 0, 0] },
              ]
            : [
                { id: "m1", label: "Registry Items", value: 114, delta: "+12 new", positive: true, sparkline: [24, 53, 79, 102, 114] },
                { id: "m2", label: "Art Mediums", value: 10, suffix: " modes", delta: "5×2", positive: true, sparkline: [2, 4, 6, 8, 10] },
                { id: "m3", label: "Organic Icons", value: 65, delta: "+20", positive: true, sparkline: [20, 32, 45, 55, 65] },
                { id: "m4", label: "Pixel Art", value: 0, suffix: "%", delta: "strict", positive: true, sparkline: [0, 0, 0, 0, 0] },
              ]
        }
      />
    ),
  },
  {
    slug: "data-table",
    kind: "block",
    category: "Data & Ops",
    categoryVi: "Dữ Liệu & Vận Hành",
    title: "DataTable",
    titleVi: "DataTable (Bảng Dữ Liệu Sổ Cái)",
    description: "Sortable, searchable, selectable, and paginated hand-ruled ledger DataTable.",
    descriptionVi: "Bảng sắp xếp, tìm kiếm, chọn dòng và phân trang kẻ nét tay.",
    span: "full",
    code: `<DataTable title="Pigment Archive" data={rows} columns={columns} pageSize={4} />`,
    render: (locale) => {
      const vi = locale === "vi";
      return (
        <DataTable
          locale={locale}
          title={vi ? "Sổ Lưu Trữ Ấn Bản Xưởng" : "Atelier Edition Ledger"}
          pageSize={4}
          data={[
            { id: "1", title: "Hồ Sen Mùa Thu", medium: "Đông Hồ", gsm: 300, status: vi ? "Đã đóng ấn" : "Sealed" },
            { id: "2", title: "Trúc Mưa Mực Tàu", medium: vi ? "Mực Sắt" : "Fountain Ink", gsm: 260, status: vi ? "Đang đi nét" : "Inking" },
            { id: "3", title: "Sương Sớm Phố Cổ", medium: vi ? "Màu Nước" : "Watercolor", gsm: 320, status: vi ? "Đã đóng ấn" : "Sealed" },
            { id: "4", title: "Mặt Cắt Kiến Trúc", medium: vi ? "Chì 2B" : "Draft 2B", gsm: 180, status: vi ? "Duyệt bản" : "Review" },
            { id: "5", title: "Đêm Sao Bảng Phấn", medium: vi ? "Phấn Màu" : "Chalk", gsm: 240, status: vi ? "Đã đóng ấn" : "Sealed" },
          ]}
          columns={[
            { key: "title", header: vi ? "Tác Phẩm" : "Artwork", sortable: true },
            { key: "medium", header: vi ? "Chất Liệu" : "Medium", sortable: true },
            { key: "gsm", header: vi ? "Định Lượng (gsm)" : "Paper (gsm)", sortable: true },
            {
              key: "status",
              header: vi ? "Trạng Thái" : "Status",
              render: (r) => (
                <Badge variant={r.status === "Sealed" || r.status === "Đã đóng ấn" ? "seal" : "wash"}>
                  {r.status}
                </Badge>
              ),
            },
          ]}
        />
      );
    },
  },
  {
    slug: "kanban-board",
    kind: "block",
    category: "Data & Ops",
    categoryVi: "Dữ Liệu & Vận Hành",
    title: "KanbanBoard",
    titleVi: "KanbanBoard (Bảng Cột Ghi Chú)",
    description: "Interactive sticky-note & sketchbook column board with live card shifting and creation.",
    descriptionVi: "Bảng cột ghi chú dính chuyển cột thật và thêm thẻ trực tiếp.",
    span: "full",
    code: `<KanbanBoard locale="vi" />`,
    render: (locale) => <KanbanBoard locale={locale} />,
  },
  {
    slug: "uptime-heatmap",
    kind: "block",
    category: "Data & Ops",
    categoryVi: "Dữ Liệu & Vận Hành",
    title: "UptimeHeatmap",
    titleVi: "UptimeHeatmap (Lưới Chấm Màu Nước 90 Ngày)",
    description: "90-day watercolor & sumi-e pigment-density grid with interactive daily inspection.",
    descriptionVi: "Lưới 90 ngày chấm màu nước theo độ đậm sắc tố kèm chú thích khi rê chuột.",
    span: "full",
    code: `<UptimeHeatmap locale="vi" />`,
    render: (locale) => <UptimeHeatmap locale={locale} />,
  },
  {
    slug: "leaderboard",
    kind: "block",
    category: "Data & Ops",
    categoryVi: "Dữ Liệu & Vận Hành",
    title: "Leaderboard",
    titleVi: "Leaderboard (Bảng Xếp Hạng Triện)",
    description: "Studio ranking board with vermilion top emblems, hachure score bars, and period toggle.",
    descriptionVi: "Bảng xếp hạng có huy hiệu màu son, thanh điểm gạch chéo và chuyển Tuần/Tổng.",
    code: `<Leaderboard locale="vi" />`,
    render: (locale) => (
      <Leaderboard
        locale={locale}
        title={locale === "vi" ? "Bảng Xếp Hạng Nghệ Nhân Xưởng" : "Atelier Craft Leaderboard"}
      />
    ),
  },

  // === AI & DEVELOPER (6) ===
  {
    slug: "ai-agent-card",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "AiAgentCard",
    titleVi: "AiAgentCard (Thẻ Trợ Lý AI Muse)",
    description: "Creative AI agent status card cycling through thinking, tool-calling, sketching, and ready.",
    descriptionVi: "Thẻ trợ lý sáng tạo hiển thị trạng thái suy nghĩ, gọi công cụ và vẽ nét.",
    code: `<AiAgentCard name="Inkwell Muse" initialState="sketching" locale="vi" />`,
    render: (locale) => <AiAgentCard locale={locale} />,
  },
  {
    slug: "execution-trace",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "ExecutionTrace",
    titleVi: "ExecutionTrace (Sơ Đồ Suy Luận Agent)",
    description: "Expandable notebook waterfall of AI reasoning, MCP tool calls, and latencies.",
    descriptionVi: "Sổ tay từng bước suy luận & gọi công cụ của agent có thể mở rộng.",
    code: `<ExecutionTrace />`,
    render: () => <ExecutionTrace />,
  },
  {
    slug: "full-chat",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "FullChat",
    titleVi: "FullChat (Trò Chuyện Đa Kênh Bong Bóng Mực)",
    description: "Multi-channel illustrated chat workspace with comic/ink speech bubbles and live sending.",
    descriptionVi: "Khung trò chuyện đa kênh bong bóng thoại vẽ tay gửi tin nhắn thật.",
    span: "full",
    code: `<FullChat />`,
    render: () => <FullChat />,
  },
  {
    slug: "prompt-library",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "PromptLibrary",
    titleVi: "PromptLibrary (Sổ Mẫu Câu Lệnh)",
    description: "Searchable prompt index with category filters, favorites, and 1-click copying.",
    descriptionVi: "Sổ mẫu câu lệnh tìm nhanh, lọc nhóm, đánh sao và chép 1 chạm.",
    span: "full",
    code: `<PromptLibrary />`,
    render: () => <PromptLibrary />,
  },
  {
    slug: "sketch-terminal",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "SketchTerminal",
    titleVi: "SketchTerminal (Dòng Lệnh Mực/Phấn)",
    description: "Interactive command terminal supporting live commands: help, theme, ls, seal, clear.",
    descriptionVi: "Khung dòng lệnh tương tác hỗ trợ gõ lệnh thật (help, theme, ls, seal, clear).",
    code: `<SketchTerminal />`,
    render: () => <SketchTerminal />,
  },
  {
    slug: "notification-center",
    kind: "block",
    category: "AI & Dev",
    categoryVi: "AI & Lập Trình",
    title: "NotificationCenter",
    titleVi: "NotificationCenter (Khay Thông Báo Chấm Son)",
    description: "Notification inbox with vermilion unread dots, filter tabs, and mark-all-read.",
    descriptionVi: "Khay thông báo chấm đỏ son lọc chưa đọc và đánh dấu đã đọc.",
    code: `<NotificationCenter />`,
    render: () => <NotificationCenter />,
  },

  // === WORKSPACE & PRODUCTIVITY (8) ===
  {
    slug: "app-shell",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "AppShell",
    titleVi: "AppShell (Khung Ứng Dụng Sổ Sáng Tạo)",
    description: "Complete sketchbook app shell with collapsible sidebar, topbar, and watercolor canvas.",
    descriptionVi: "Khung ứng dụng gồm thanh bên thu gọn, thanh đầu trang và vùng vẽ.",
    span: "full",
    code: `<AppShell brand="Atelier Studio">...</AppShell>`,
    render: () => <AppShell />,
  },
  {
    slug: "control-center",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "ControlCenter",
    titleVi: "ControlCenter (Bảng Điều Khiển Chất Liệu)",
    description: "Live control panel switching art mediums, Light/Dark, roughness, animations, and foley.",
    descriptionVi: "Bảng điều khiển đổi ngay 5 chất liệu, độ phóng khoáng nét và âm thanh bút.",
    code: `<ControlCenter locale="vi" />`,
    render: (locale) => <ControlCenter locale={locale} />,
  },
  {
    slug: "focus-timer",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "FocusTimer",
    titleVi: "FocusTimer (Pomodoro Vòng Mực)",
    description: "Working Pomodoro timer with organic SVG ink ring, presets, start/pause, and reset.",
    descriptionVi: "Đồng hồ tập trung vẽ tay chạy thật kèm vòng tiến độ nét mực.",
    code: `<FocusTimer defaultMinutes={25} />`,
    render: () => <FocusTimer />,
  },
  {
    slug: "project-checklist",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "ProjectChecklist",
    titleVi: "ProjectChecklist (Danh Sách Gạch Ngang Tay)",
    description: "Task list with hand-drawn SVG vermilion strikethrough when checked, plus quick add.",
    descriptionVi: "Danh sách công việc có nét gạch ngang vẽ tay màu son khi hoàn thành.",
    code: `<ProjectChecklist />`,
    render: () => <ProjectChecklist />,
  },
  {
    slug: "export-panel",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "ExportPanel",
    titleVi: "ExportPanel (Bảng Xuất SVG/PNG/JSON)",
    description: "Studio export panel with SVG, PNG, JSON formats, scale selector, and paper grain toggle.",
    descriptionVi: "Bảng xuất tệp SVG/PNG/JSON kèm chọn tỉ lệ 1x–3x và vân giấy.",
    code: `<ExportPanel filename="dong-ho-sketch" />`,
    render: () => <ExportPanel />,
  },
  {
    slug: "palette-picker",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "PalettePicker",
    titleVi: "PalettePicker (Khay Pha Màu Khoáng Đông Hồ)",
    description: "Watercolor pan & Vietnamese Đông Hồ mineral pigment selector with 1-click hex copy.",
    descriptionVi: "Khay pha màu nước & bảng khoáng Đông Hồ chọn màu và chép mã hex trực tiếp.",
    code: `<PalettePicker />`,
    render: () => <PalettePicker />,
  },
  {
    slug: "sketch-audio-player",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "SketchAudioPlayer",
    titleVi: "SketchAudioPlayer (Máy Phát Sóng Mực)",
    description: "Ambient audio player with hand-drawn waveform bars, scrubbing, and track switcher.",
    descriptionVi: "Máy phát âm thanh với thanh sóng vẽ tay tua trực tiếp và đổi bài.",
    code: `<SketchAudioPlayer />`,
    render: () => <SketchAudioPlayer />,
  },
  {
    slug: "questionnaire",
    kind: "block",
    category: "Workspace",
    categoryVi: "Không Gian Làm Việc",
    title: "Questionnaire",
    titleVi: "Questionnaire (Khảo Sát Nhiều Bước)",
    description: "Multi-step interactive quiz with brush-stroke progress bar and woodblock sealed result.",
    descriptionVi: "Khảo sát nhiều bước có thanh tiến độ gạch chéo và màn kết đóng triện.",
    code: `<Questionnaire />`,
    render: () => <Questionnaire />,
  },

  // === SAAS, MARKETING & DELIGHT (9) ===
  {
    slug: "pricing-table",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "PricingTable",
    titleVi: "PricingTable (Bảng Giá Khoanh Mực)",
    description: "3-tier pricing table with Monthly/Yearly toggle and hand-circled featured plan.",
    descriptionVi: "Bảng giá 3 gói vẽ tay khoanh tròn mực son gói nổi bật + chuyển Tháng/Năm.",
    span: "full",
    code: `<PricingTable />`,
    render: () => <PricingTable />,
  },
  {
    slug: "marketing-showcase",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "MarketingShowcase",
    titleVi: "MarketingShowcase (Bento Minh Họa)",
    description: "Illustrated Bento showcase blending watercolor washes, counters, and Đông Hồ seal.",
    descriptionVi: "Lưới Bento giới thiệu sản phẩm kết hợp màu nước, số liệu và dấu triện.",
    span: "full",
    code: `<MarketingShowcase locale="vi" />`,
    render: (locale) => <MarketingShowcase locale={locale} />,
  },
  {
    slug: "sketch-404",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "Sketch404",
    titleVi: "Sketch404 (Trang 404 Mê Cung Giấy)",
    description: "Charming hand-drawn 404 page with a playable ink-drop paper maze to reach home!",
    descriptionVi: "Trang 404 vẽ tay kèm mê cung giấy tương tác dẫn giọt mực về nhà!",
    span: "full",
    code: `<Sketch404 onGoHome={() => navigate("/")} />`,
    render: () => <Sketch404 />,
  },
  {
    slug: "auth-card",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "AuthCard",
    titleVi: "AuthCard (Thẻ Đăng Nhập Đóng Triện)",
    description: "Woodblock-sealed Sign In / Sign Up card with password toggle and validation.",
    descriptionVi: "Thẻ đăng nhập/đăng ký có con dấu mộc bản và nút ẩn hiện mật khẩu.",
    code: `<AuthCard />`,
    render: () => <AuthCard />,
  },
  {
    slug: "weather-sketch-card",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "WeatherSketchCard",
    titleVi: "WeatherSketchCard (Thẻ Thời Tiết Màu Nước)",
    description: "Interactive watercolor weather card switching Sunny, Rainy, Misty & Starry moods.",
    descriptionVi: "Thẻ thời tiết màu nước chuyển đổi Nắng/Mưa/Sương/Đêm sao và °C/°F.",
    code: `<WeatherSketchCard city="Hà Nội · Bắc Ninh" />`,
    render: () => <WeatherSketchCard />,
  },
  {
    slug: "folder-deck",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "FolderDeck",
    titleVi: "FolderDeck (Tập Bản Thảo Kẹp Giấy)",
    description: "Interactive manuscript folder stack that fans open on click.",
    descriptionVi: "Chồng tập bản thảo kẹp giấy bấm mở từng hồ sơ.",
    code: `<FolderDeck />`,
    render: () => <FolderDeck />,
  },
  {
    slug: "floating-dock",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "FloatingDock",
    titleVi: "FloatingDock (Khay Bút Họa Sĩ Nổi)",
    description: "Floating artist pen & brush tray with springy hover lift and active dot.",
    descriptionVi: "Khay dụng cụ họa sĩ nổi với hiệu ứng nhấc bút mượt mà.",
    code: `<FloatingDock />`,
    render: () => (
      <div className="flex justify-center py-3">
        <FloatingDock />
      </div>
    ),
  },
  {
    slug: "window-frame",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "WindowFrame",
    titleVi: "WindowFrame (Khung Cửa Sổ Tranh)",
    description: "Framed ink/woodblock window with fold toggle, ruled or wash interior, and status bar.",
    descriptionVi: "Khung cửa sổ đóng khung mực/gỗ có nút thu gọn và thanh trạng thái.",
    code: `<WindowFrame title="Plate 04" ruled>...</WindowFrame>`,
    render: () => (
      <WindowFrame title="Atelier Folio · Plate 04" ruled>
        <p className="text-sm">
          Hand-ruled parchment folio inside a collapsible woodblock window frame.
        </p>
      </WindowFrame>
    ),
  },
  {
    slug: "scenic-footer",
    kind: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Điểm Nhấn",
    title: "ScenicFooter",
    titleVi: "ScenicFooter (Chân Trang Phong Cảnh)",
    description: "Illustrated footer with ink-washed hills horizon SVG, newsletter form, and WoodblockSeal.",
    descriptionVi: "Chân trang minh họa đồi núi mực tàu, ô đăng ký bản tin và dấu triện.",
    span: "full",
    code: `<ScenicFooter />`,
    render: () => <ScenicFooter />,
  },

  // === SIGNATURE CRAFT BLOCKS (12) ===
  {
    slug: "sketch-box",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "SketchBox / HandDrawnFrame",
    titleVi: "SketchBox (Khung SVG Vẽ Tay)",
    description: "ResizeObserver-driven deterministic double-stroke SVG frame with hachure & wash fills.",
    descriptionVi: "Khung vẽ tay tự sinh theo kích thước thực, hỗ trợ gạch chéo & loang màu nước.",
    span: "full",
    code: `<SketchBox seed="sb-1" fillStyle="hachure">...</SketchBox>`,
    render: () => (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SketchBox seed="sb-1" fillStyle="none">
          <div className="ink-font-display font-bold">Double-Stroke</div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">Jitter-free seeded SVG outline.</p>
        </SketchBox>
        <SketchBox seed="sb-2" fillStyle="hachure">
          <div className="ink-font-display font-bold">Diagonal Hachure</div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">Rotated scanline pen hatching.</p>
        </SketchBox>
        <SketchBox seed="sb-3" fillStyle="wash" overshoot={7}>
          <div className="ink-font-display font-bold">Draft Overshoot</div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">Architectural corner extensions.</p>
        </SketchBox>
      </div>
    ),
  },
  {
    slug: "watercolor-wash-card",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "WatercolorWashCard",
    titleVi: "WatercolorWashCard (Thẻ Màu Nước Loang)",
    description: "Cold-press card with SVG feTurbulence edge-bloom washes in Đông Hồ, botanical, and sunset palettes.",
    descriptionVi: "Thẻ giấy lạnh kết hợp bộ lọc loang màu nước Đông Hồ, thảo mộc & hoàng hôn.",
    code: `<WatercolorWashCard palette="dongho" title="Hương Sắc Đông Hồ">...</WatercolorWashCard>`,
    render: (locale) => (
      <WatercolorWashCard
        palette="dongho"
        title={locale === "vi" ? "Hương Sắc Đông Hồ" : "Đông Hồ Pigment Wash"}
        subtitle={locale === "vi" ? "Giấy điệp · Đỏ son · Vàng hoè" : "Giấy điệp · Vermilion · Ochre"}
      >
        <p className="text-xs leading-relaxed">
          Chained <code className="ink-font-mono">feTurbulence</code> + <code className="ink-font-mono">feDisplacementMap</code> for wet-edge pigment pooling.
        </p>
      </WatercolorWashCard>
    ),
  },
  {
    slug: "woodblock-seal",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "WoodblockSeal",
    titleVi: "WoodblockSeal (Dấu Triện Mộc Bản)",
    description: "Carved vermilion East Asian & Vietnamese woodblock seal in square, oval, circle, and gourd shapes.",
    descriptionVi: "Dấu triện son khắc gỗ 4 dáng (vuông, bầu dục, tròn, hồ lô) nét âm/dương.",
    code: `<WoodblockSeal text={"ĐÔNG\\nHỒ"} shape="square" size={58} />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <WoodblockSeal text={"ĐÔNG\nHỒ"} shape="square" size={58} />
        <WoodblockSeal text={"AN\nNHIÊN"} shape="oval" carveStyle="yang" size={54} />
        <WoodblockSeal text="SEN" shape="gourd" size={54} />
        <WoodblockSeal text="MỰC" shape="circle" size={54} />
      </div>
    ),
  },
  {
    slug: "doodle-annotations",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "DoodleUnderline, DoodleCircle, StickyNote, PaperTape & MarginNote",
    titleVi: "Gạch Chân, Khoanh Tròn, Ghi Chú Dán Băng Keo & Ghi Chú Lề",
    description: "Hand-drawn underlines, organic hand-circled emphasis loops, translucent highlighters, taped StickyNote field cards, PaperTape strips, and curved DoodleConnector callouts.",
    descriptionVi: "Đường gạch chân vẽ tay, vòng khoanh hữu cơ, bút dạ quang, thẻ ghi chú dán băng keo giấy StickyNote, PaperTape và nét nối DoodleConnector.",
    code: `<DoodleUnderline variant="chalk-double">living ink</DoodleUnderline>\n<StickyNote title="Field study" tag="Lotus" tone="butter">Dilute vermilion 1:3.</StickyNote>`,
    render: (locale) => (
      <div className="space-y-4 text-sm">
        <p className="leading-relaxed">
          {locale === "vi" ? "Kết hợp " : "Combine "}
          <DoodleUnderline variant="wavy">{locale === "vi" ? "gạch lượn sóng" : "wavy underline"}</DoodleUnderline>,{" "}
          <DoodleUnderline variant="chalk-double">{locale === "vi" ? "phấn đôi" : "chalk-double"}</DoodleUnderline>,{" "}
          <DoodleCircle seed="demo-circle" className="ink-font-mono ink-tabular text-xs font-bold">
            114/114
          </DoodleCircle>{" "}
          {locale === "vi" ? "và " : "and "}
          <HighlighterMark tone="butter">{locale === "vi" ? "bút dạ bơ" : "butter wash"}</HighlighterMark>.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <StickyNote
            title={locale === "vi" ? "Ghi chú màu sen" : "Lotus wash note"}
            tag={locale === "vi" ? "Sổ thực địa" : "Field note"}
            date="06:30"
            tone="butter"
          >
            {locale === "vi"
              ? "Thẻ ghi chú dán bằng PaperTape giữ chữ thân bài rõ nét trên nền giấy."
              : "Taped field note using PaperTape with calm legible body copy."}
          </StickyNote>
          <div className="flex flex-col justify-between gap-2">
            <MarginNote author="Inkwell Atelier">
              {locale === "vi" ? "100% đường SVG nhẹ, hỗ trợ dấu tiếng Việt rõ nét." : "100% vector SVG — crisp Vietnamese diacritics everywhere."}
            </MarginNote>
            <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <PaperTape tone="sage" angle={-2} className="w-12" />
              <DoodleConnector x1={4} y1={10} x2={56} y2={10} active className="h-5 w-16" />
              <span>DoodleConnector</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: "comic-panel-grid",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "ComicPanelGrid & SpeechBubble",
    titleVi: "Khung Truyện Tranh & Bong Bóng Thoại",
    description: "Multi-panel manga/storybook grid with speech, thought, and whisper bubbles.",
    descriptionVi: "Lưới khung truyện tranh kèm bong bóng thoại, suy nghĩ và thì thầm.",
    span: "full",
    code: `<ComicPanelGrid columns={3}><ComicPanel>...</ComicPanel></ComicPanelGrid>`,
    render: () => (
      <ComicPanelGrid columns={3}>
        <ComicPanel caption="Panel 01 · Ink" panelNumber="01">
          <SpeechBubble speaker="Illustrator">Begin with a bowed fountain-pen line!</SpeechBubble>
        </ComicPanel>
        <ComicPanel caption="Panel 02 · Wash" panelNumber="02" tone="wash">
          <SpeechBubble variant="thought" tail="right" speaker="Muse">Add indigo & ochre bloom...</SpeechBubble>
        </ComicPanel>
        <ComicPanel caption="Panel 03 · Seal" panelNumber="03" tone="hatch">
          <SpeechBubble variant="whisper" speaker="Carver">Stamp the vermilion seal!</SpeechBubble>
        </ComicPanel>
      </ComicPanelGrid>
    ),
  },
  {
    slug: "sketch-chart",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "SketchChart (Bar / Line / Area)",
    titleVi: "SketchChart (Biểu Đồ Cột / Đường / Vùng)",
    description: "Deterministic hand-drawn chart supporting hachure bars, smooth lines, and watercolor areas.",
    descriptionVi: "Biểu đồ nét tay chuyển đổi trực tiếp giữa Cột gạch chéo, Đường cong và Vùng màu nước.",
    code: `<SketchChart variant="area" data={data} />`,
    render: (locale) => <SketchChartDemo vi={locale === "vi"} />,
  },
  {
    slug: "storybook-callout",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "StorybookCallout",
    titleVi: "StorybookCallout (Trích Dẫn Sách Truyện)",
    description: "Editorial drop-cap quote callout accented with a custom woodblock seal.",
    descriptionVi: "Khối trích dẫn có chữ đầu lớn drop-cap kèm dấu triện mộc bản.",
    code: `<StorybookCallout quote="..." attribution="Inkwell Manifesto" sealText={"MỰC\\nVẼ"} />`,
    render: (locale) => (
      <StorybookCallout
        quote={
          locale === "vi"
            ? "Giao diện đẹp có thể ấm áp như trang sổ phác thảo mở ra mỗi sáng bên tách trà."
            : "Software can feel as warm and inviting as an open sketchbook beside morning tea."
        }
        attribution="Inkwell UI Manifesto"
        sealText={locale === "vi" ? "MỰC\nVẼ" : "INK\nART"}
      />
    ),
  },
  {
    slug: "illustrated-timeline",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "IllustratedTimeline",
    titleVi: "IllustratedTimeline (Dòng Thời Gian Minh Họa)",
    description: "Hand-drawn vertical milestone spine with pigment tags and paper cards.",
    descriptionVi: "Dòng thời gian vẽ tay với thẻ giấy và nhãn sắc tố.",
    code: `<IllustratedTimeline entries={entries} />`,
    render: () => (
      <IllustratedTimeline
        entries={[
          { id: "1", date: "v0.1.0", title: "5 Mediums & Sketch Engine", description: "Locked deterministic Bézier geometry & Đông Hồ giấy điệp tokens.", tag: "Core" },
          { id: "2", date: "v2.0.0", title: "101 Items & 100% Live Showcase", description: "Full Base UI parity + 28 App/Data/AI/SaaS blocks + coverage guard.", tag: "Parity" },
        ]}
      />
    ),
  },
  {
    slug: "flashcard-deck",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "FlashcardDeck",
    titleVi: "FlashcardDeck (Bộ Thẻ Học Lật Mặt)",
    description: "Interactive flip study deck ideal for EdTech and language learning.",
    descriptionVi: "Bộ thẻ học lật mặt tương tác cho EdTech và ghi nhớ kiến thức.",
    code: `<FlashcardDeck cards={cards} />`,
    render: () => (
      <FlashcardDeck
        cards={[
          { id: "1", tag: "Watercolor", front: "Click to flip: What creates wet-edge pigment bloom?", back: "SVG feTurbulence + feDisplacementMap + soft alpha color matrix." },
          { id: "2", tag: "Đông Hồ", front: "What gives giấy điệp its subtle iridescent sheen?", back: "Finely crushed scallop shell powder brushed onto handmade dó paper." },
        ]}
      />
    ),
  },
  {
    slug: "sketch-flowchart",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "SketchFlowchart",
    titleVi: "SketchFlowchart (Sơ Đồ Khối Kéo Thả)",
    description: "Interactive node-and-arrow hand-drawn flowchart with curved sketchArrow connectors.",
    descriptionVi: "Sơ đồ khối nối mũi tên cong vẽ tay hỗ trợ tương tác trực tiếp.",
    span: "full",
    code: `<SketchFlowchart />`,
    render: () => <SketchFlowchart />,
  },
  {
    slug: "living-botanical-canvas",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "LivingBotanicalCanvas",
    titleVi: "LivingBotanicalCanvas (Tranh Procedural Động)",
    description: "Viewport-aware HTML5 Canvas botanical scenes (Lotus, Bamboo, Peach Blossom, Chalk Stars).",
    descriptionVi: "Tranh Canvas procedural 4 cảnh tự đóng băng khi cuộn khuất màn hình.",
    code: `<LivingBotanicalCanvas scene="bamboo" height={240} />`,
    render: () => <LivingBotanicalCanvas scene="bamboo" height={235} caption="Sumi-e Bamboo · Auto-pauses offscreen" />,
  },
  {
    slug: "ink-command-palette",
    kind: "block",
    category: "Signature Craft",
    categoryVi: "Thủ Công Đặc Trưng",
    title: "InkCommandPalette",
    titleVi: "InkCommandPalette (Bảng Lệnh ⌘K)",
    description: "Keyboard-first sketchbook command palette with live search and grouped actions.",
    descriptionVi: "Bảng lệnh tìm kiếm nhanh điều khiển hoàn toàn bằng bàn phím.",
    code: `<InkCommandPalette open={open} onOpenChange={setOpen} items={items} />`,
    render: (locale) => <CommandPaletteBlockDemo vi={locale === "vi"} />,
  },

  // === SIGNATURE STUDIOS (3) ===
  {
    slug: "sketch-canvas-studio",
    kind: "block",
    category: "Studios",
    categoryVi: "Xưởng Sáng Tạo",
    title: "SketchCanvasStudio",
    titleVi: "SketchCanvasStudio (Xưởng Vẽ Tự Do)",
    description: "Interactive freehand ink & calligraphy drawing studio with brush presets and export.",
    descriptionVi: "Xưởng vẽ tự do bằng mực sắt, cọ nước và xuất bản vẽ.",
    span: "full",
    code: `<SketchCanvasStudio locale="vi" />`,
    render: (locale) => <SketchCanvasStudio locale={locale} />,
  },
  {
    slug: "watercolor-gallery-studio",
    kind: "block",
    category: "Studios",
    categoryVi: "Xưởng Sáng Tạo",
    title: "WatercolorGalleryStudio",
    titleVi: "WatercolorGalleryStudio (Phòng Tranh Màu Nước)",
    description: "Switch and tune 4 living procedural botanical canvases in real time.",
    descriptionVi: "Điều khiển 4 bức tranh màu nước & mực tàu động theo thời gian thực.",
    span: "full",
    code: `<WatercolorGalleryStudio locale="vi" />`,
    render: (locale) => <WatercolorGalleryStudio locale={locale} />,
  },
  {
    slug: "seal-crafter-studio",
    kind: "block",
    category: "Studios",
    categoryVi: "Xưởng Sáng Tạo",
    title: "SealCrafterStudio",
    titleVi: "SealCrafterStudio (Xưởng Khắc Triện Đông Hồ)",
    description: "Customize text, shape, carve style, and export your personal woodblock seal as SVG.",
    descriptionVi: "Tùy biến chữ, dáng dấu, kiểu khắc âm/dương và tải xuống tệp SVG.",
    span: "full",
    code: `<SealCrafterStudio locale="vi" />`,
    render: (locale) => <SealCrafterStudio locale={locale} />,
  },

  // === FULL-APP TEMPLATES (3) ===
  {
    slug: "template-edtech-lesson",
    kind: "block",
    category: "App Templates",
    categoryVi: "Mẫu Ứng Dụng",
    title: "TemplateEdTechLesson",
    titleVi: "TemplateEdTechLesson (Bài Học & Quiz EdTech)",
    description: "Full interactive lesson & quiz application template with flashcards and progress.",
    descriptionVi: "Mẫu ứng dụng bài học tương tác kèm thẻ học và bài kiểm tra.",
    span: "full",
    code: `<TemplateEdTechLesson locale="vi" />`,
    render: (locale) => <TemplateEdTechLesson locale={locale} />,
  },
  {
    slug: "template-travel-journal",
    kind: "block",
    category: "App Templates",
    categoryVi: "Mẫu Ứng Dụng",
    title: "TemplateTravelJournal",
    titleVi: "TemplateTravelJournal (Nhật Ký Du Hý Minh Họa)",
    description: "Illustrated travel journal workspace with watercolor cards, seals, and margin notes.",
    descriptionVi: "Mẫu nhật ký du lịch vẽ tay kèm thẻ màu nước, triện đỏ và ghi chú lề.",
    span: "full",
    code: `<TemplateTravelJournal locale="vi" />`,
    render: (locale) => <TemplateTravelJournal locale={locale} />,
  },
  {
    slug: "template-brainstorm-workspace",
    kind: "block",
    category: "App Templates",
    categoryVi: "Mẫu Ứng Dụng",
    title: "TemplateBrainstormWorkspace",
    titleVi: "TemplateBrainstormWorkspace (Sơ Đồ Tư Duy & AI Muse)",
    description: "Creative mindmap & AI brainstorming workspace powered by SketchFlowchart.",
    descriptionVi: "Mẫu không gian sơ đồ tư duy & gợi ý sáng tạo cùng AI Muse.",
    span: "full",
    code: `<TemplateBrainstormWorkspace locale="vi" />`,
    render: (locale) => <TemplateBrainstormWorkspace locale={locale} />,
  },
  {
    slug: "template-sumi-dev",
    kind: "block",
    category: "App Templates",
    categoryVi: "Mẫu Ứng Dụng",
    title: "TemplateSumiDevStudio",
    titleVi: "TemplateSumiDevStudio (Xưởng Mã Thủy Mặc Sumi)",
    description: "Minimalist Sumi-e ink-wash IDE & code review studio with file tree, inline diff, AI margin note, and live verify strip.",
    descriptionVi: "Mẫu công cụ lập trình / IDE thủy mặc lấy cảm hứng từ Sumi với cây thư mục, diff mực và bút phê AI.",
    span: "full",
    code: `<TemplateSumiDevStudio locale="vi" />`,
    render: (locale) => <TemplateSumiDevStudio locale={locale} />,
  },
];

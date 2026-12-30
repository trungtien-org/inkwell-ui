import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActionButton,
  Alert,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  AnimatedNumber,
  AnnouncementBar,
  AspectRatio,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  BrushRating,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ContextMenu,
  CopyField,
  Countdown,
  DEFAULT_INKWELL_PIGMENTS,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  FileDropzone,
  FormField,
  FountainPenIcon,
  HoldButton,
  HoverCard,
  INK_ICON_NAMES,
  InkIcon,
  InkMarker,
  InkRippleButton,
  InkStatusDot,
  InkwellProvider,
  InlineEdit,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Kbd,
  Label,
  LotusIcon,
  Menubar,
  NumberInput,
  NumberStepper,
  OtpInput,
  Pagination,
  PaperDivider,
  PasswordInput,
  PigmentMeter,
  PigmentSwatchPicker,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioItem,
  ResizablePanelGroup,
  ScrollArea,
  SealHoldConfirm,
  SearchInput,
  SecretField,
  SegmentedControl,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  SketchSparkline,
  Slider,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TagInput,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  WoodblockSeal,
  useInkwellToast,
} from "inkwell-ui";
import type { ShowcaseItemDef } from "../components/ShowcaseCard";

function SegmentedControlDemo({ vi }: { vi: boolean }) {
  const [nib, setNib] = React.useState<"fine" | "brush" | "woodcut">("fine");
  const strokeW = nib === "fine" ? 1.5 : nib === "brush" ? 4.5 : 3.2;
  return (
    <div className="space-y-3">
      <SegmentedControl
        size="sm"
        aria-label={vi ? "Chọn ngòi bút" : "Select nib style"}
        value={nib}
        onValueChange={setNib}
        options={[
          { value: "fine", label: vi ? "Mực 0.3mm" : "Fine 0.3mm" },
          { value: "brush", label: vi ? "Cọ 1.0mm" : "Brush 1.0mm" },
          { value: "woodcut", label: vi ? "Khắc Gỗ" : "Woodcut" },
        ]}
      />
      <div className="ink-well flex items-center justify-between px-3 py-2">
        <svg viewBox="0 0 180 28" className="h-7 w-44" aria-hidden="true">
          <path
            d="M4 18 C36 6, 72 24, 112 12 C138 5, 158 18, 176 14"
            fill="none"
            stroke="var(--ink-accent)"
            strokeWidth={strokeW}
            strokeLinecap="round"
            strokeDasharray={nib === "woodcut" ? "8 3" : undefined}
          />
        </svg>
        <span className="ink-font-mono ink-tabular text-[11px] text-[var(--ink-muted)]">
          {strokeW.toFixed(1)}px
        </span>
      </div>
    </div>
  );
}

function NumberStepperDemo({ vi }: { vi: boolean }) {
  const [nibSize, setNibSize] = React.useState(2.5);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <NumberStepper
        value={nibSize}
        onValueChange={setNibSize}
        min={0.5}
        max={8}
        step={0.5}
        unit="mm"
        label={vi ? "Cỡ ngòi cọ" : "Brush nib size"}
        decreaseLabel={vi ? "Giảm" : "Decrease"}
        increaseLabel={vi ? "Tăng" : "Increase"}
      />
      <svg viewBox="0 0 120 30" className="h-8 w-28" aria-hidden="true">
        <path
          d="M6 18 Q60 6, 114 18"
          fill="none"
          stroke="var(--ink-fg)"
          strokeWidth={nibSize * 1.4}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function InlineEditDemo({ vi }: { vi: boolean }) {
  const [title, setTitle] = React.useState(
    vi ? "Hồ Sen Giấy Điệp — Bản Phác 04" : "Lotus Pond on Giấy Điệp — Draft 04",
  );
  return (
    <InlineEdit
      label={vi ? "Tên bản phác (bấm để sửa)" : "Artwork title (click to edit)"}
      value={title}
      onSave={setTitle}
      editLabel={vi ? "Sửa" : "Edit"}
      saveLabel={vi ? "Lưu" : "Save"}
      cancelLabel={vi ? "Hủy" : "Cancel"}
    />
  );
}

function AvatarGroupDemo({ vi }: { vi: boolean }) {
  const [max, setMax] = React.useState(4);
  const artists = [
    { id: "1", name: "Minh Khôi", fallback: "MK", tone: "seal" as const },
    { id: "2", name: "Lan Anh", fallback: "LA", tone: "accent" as const },
    { id: "3", name: "Đông Hồ", fallback: "ĐH", tone: "secondary" as const },
    { id: "4", name: "Trúc Mai", fallback: "TM", tone: "wash" as const },
    { id: "5", name: "Hoàng Sơn", fallback: "HS", tone: "seal" as const },
    { id: "6", name: "Thu Cúc", fallback: "TC", tone: "accent" as const },
    { id: "7", name: "Gia Bảo", fallback: "GB", tone: "secondary" as const },
  ];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <AvatarGroup
        items={artists}
        max={max}
        onOverflowClick={() => setMax((m) => (m >= artists.length ? 4 : artists.length))}
        overflowLabel={(n) => (vi ? `Hiện thêm ${n} họa sĩ` : `Show ${n} more artists`)}
      />
      <Button size="sm" variant="ghost" onClick={() => setMax((m) => (m === 4 ? 7 : 4))}>
        {max === 4 ? (vi ? "Hiện tất cả" : "Expand all") : vi ? "Thu gọn" : "Collapse"}
      </Button>
    </div>
  );
}

function BrushRatingDemo({ vi }: { vi: boolean }) {
  const [rating, setRating] = React.useState(4);
  const [shape, setShape] = React.useState<"star" | "seal" | "lotus">("seal");
  return (
    <div className="space-y-3">
      <SegmentedControl
        size="sm"
        aria-label={vi ? "Dáng đánh giá" : "Rating shape"}
        value={shape}
        onValueChange={setShape}
        options={[
          { value: "star", label: vi ? "Sao" : "Star" },
          { value: "seal", label: vi ? "Triện son" : "Seal" },
          { value: "lotus", label: vi ? "Hoa sen" : "Lotus" },
        ]}
      />
      <BrushRating
        value={rating}
        onValueChange={setRating}
        shape={shape}
        label={vi ? "Độ mịn giấy dó" : "Dó paper texture"}
      />
    </div>
  );
}

function PigmentMeterDemo({ vi }: { vi: boolean }) {
  const [level, setLevel] = React.useState(78);
  return (
    <div className="space-y-3">
      <PigmentMeter
        value={level}
        label={vi ? "Mực bình thủy mặc" : "Sumi ink reservoir"}
        fillStyle="hatch"
        zoneLabels={
          vi
            ? { good: "Ổn định", warn: "Chú ý", high: "Gần đầy" }
            : { good: "Optimum", warn: "Caution", high: "Limit" }
        }
      />
      <PigmentMeter
        value={42}
        label={vi ? "Hộp màu khoáng" : "Mineral pigment pan"}
        fillStyle="wash"
        zoneLabels={
          vi
            ? { good: "Ổn định", warn: "Chú ý", high: "Gần đầy" }
            : { good: "Optimum", warn: "Caution", high: "Limit" }
        }
      />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setLevel((v) => Math.max(5, v - 20))}>
          −20%
        </Button>
        <Button size="sm" variant="outline" onClick={() => setLevel((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
      </div>
    </div>
  );
}

function PigmentSwatchPickerDemo({ vi }: { vi: boolean }) {
  const [color, setColor] = React.useState(DEFAULT_INKWELL_PIGMENTS[0].value);
  return (
    <div className="space-y-3">
      <PigmentSwatchPicker
        value={color}
        onValueChange={(next) => setColor(next)}
        label={vi ? "Chọn sắc tố khoáng Đông Hồ" : "Select Đông Hồ pigment"}
      />
      <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
        <span
          className="h-3.5 w-16 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        <span>{vi ? "Nét cọ đang chấm" : "Active brush swatch"}</span>
      </div>
    </div>
  );
}

function ActionButtonDemo({ vi }: { vi: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ActionButton
        loadingLabel={vi ? "Đang vẽ..." : "Inking..."}
        successLabel={vi ? "Đã lưu!" : "Saved!"}
        onAction={() => new Promise((r) => setTimeout(r, 650))}
      >
        {vi ? "Lưu Bản Thảo" : "Save Sketch"}
      </ActionButton>
      <HoldButton
        holdingLabel={vi ? "Giữ tiếp..." : "Keep holding..."}
        confirmedLabel={vi ? "Đã đóng ấn!" : "Sealed!"}
      >
        {vi ? "Nhấn Giữ Đóng Triện" : "Hold to Seal"}
      </HoldButton>
    </div>
  );
}

function AnimatedNumberDemo({ vi }: { vi: boolean }) {
  const [val, setVal] = React.useState(1248);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <AnimatedNumber value={val} prefix="₫" className="text-3xl font-bold text-[var(--ink-accent)]" />
        <Button size="sm" variant="outline" onClick={() => setVal((v) => v + 250)}>
          +250
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setVal(1248)}>
          Reset
        </Button>
      </div>
      <Countdown
        initialSeconds={2 * 86400 + 5 * 3600 + 34 * 60 + 19}
        labels={
          vi
            ? { days: "Ngày", hours: "Giờ", minutes: "Phút", seconds: "Giây" }
            : { days: "Days", hours: "Hours", minutes: "Mins", seconds: "Secs" }
        }
      />
    </div>
  );
}

function CalendarDemo({ vi }: { vi: boolean }) {
  const [selected, setSelected] = React.useState<Date>(() => new Date());
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Calendar
        locale={vi ? "vi" : "en"}
        selected={selected}
        onSelect={setSelected}
        eventDates={[new Date().toISOString().slice(0, 10)]}
      />
    </div>
  );
}

function DrawerDemo({ vi }: { vi: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Button variant="wash" size="sm" onClick={() => setOpen(true)}>
        {vi ? "Mở Ngăn Giấy Dưới (Drawer)" : "Open Bottom Drawer"}
      </Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title={vi ? "Ngăn Giấy Phác Thảo" : "Sketchbook Pull-Up Drawer"}
        description={vi ? "Trượt lên từ cạnh dưới với tay cầm khâu chỉ." : "Slides up from the bottom edge with a stitched paper handle."}
      >
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Nhấn ESC hoặc chạm vùng tối bên ngoài để đóng ngăn giấy."
            : "Press Escape or click the backdrop to fold this sheet away."}
        </p>
      </Drawer>
    </div>
  );
}

function IconsBrowserDemo({ vi }: { vi: boolean }) {
  const [query, setQuery] = React.useState("");
  const list = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? INK_ICON_NAMES.filter((n) => n.toLowerCase().includes(q)) : INK_ICON_NAMES;
  }, [query]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="ink-font-hand text-xs text-[var(--ink-muted)]">
          {list.length} / {INK_ICON_NAMES.length} {vi ? "icon nét vẽ tay" : "organic SVG icons"}
        </span>
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder={vi ? "Lọc icon (Lotus, Pen, Seal...)" : "Filter icons (Lotus, Pen, Seal...)"}
          className="h-8 w-56"
        />
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-11">
        {list.map((name) => (
          <div
            key={name}
            className="ink-surface flex flex-col items-center gap-1 p-2 text-center hover:bg-[var(--ink-wash-a)]"
          >
            <InkIcon name={name} size={20} />
            <span className="ink-font-mono w-full truncate text-[11px] text-[var(--ink-muted)]">
              {name.replace(/Icon$/, "")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SliderDemo({ vi }: { vi: boolean }) {
  const [val, setVal] = React.useState(68);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span>{vi ? "Độ ướt cọ màu nước" : "Watercolor Brush Wetness"}</span>
        <span className="ink-font-mono">{val}%</span>
      </div>
      <Slider value={val} min={0} max={100} onValueChange={(v) => setVal(typeof v === "number" ? v : v[0])} />
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} totalPages={6} onPageChange={setPage} />;
}

function ToastDemo({ vi }: { vi: boolean }) {
  const { toast } = useInkwellToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast({
            title: vi ? "Đã lưu bản thảo!" : "Sketch saved!",
            description: vi ? "Ghi chú ghim giấy ở góc màn hình." : "Pinned sketchbook toast notification.",
            variant: "success",
          })
        }
      >
        {vi ? "Bắn Toast Thành Công" : "Success Toast"}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast({
            title: vi ? "Lưu ý sắc tố" : "Pigment Warning",
            description: vi ? "Chờ lớp màu nền khô trước khi tô chồng." : "Let base wash dry before glazing.",
            variant: "warning",
          })
        }
      >
        {vi ? "Toast Cảnh Báo" : "Warning Toast"}
      </Button>
    </div>
  );
}

function SelectDemo() {
  const [paper, setPaper] = React.useState("dongho");
  return (
    <Select value={paper} onValueChange={(v) => v && setPaper(v)}>
      <SelectTrigger className="max-w-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="dongho">Giấy Điệp Đông Hồ</SelectItem>
        <SelectItem value="cotton">300gsm Cold-Press Cotton</SelectItem>
        <SelectItem value="vellum">Architect Drafting Vellum</SelectItem>
        <SelectItem value="slate">Atelier Moss Slate</SelectItem>
      </SelectContent>
    </Select>
  );
}

function FormFieldDemo({ vi }: { vi: boolean }) {
  const [q, setQ] = React.useState("");
  const [draftName, setDraftName] = React.useState("AB");
  const isInvalid = draftName.trim().length < 3;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <FormField label={vi ? "Mật khẩu xưởng" : "Atelier Passphrase"} required>
        <PasswordInput defaultValue="giay-diep-2026" />
      </FormField>
      <FormField label={vi ? "Tìm nhanh" : "Search Field"}>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ("")} placeholder={vi ? "Tìm kiếm..." : "Search..."} />
      </FormField>
      <FormField label={vi ? "Độ dày giấy (gsm)" : "Paper Weight (gsm)"}>
        <NumberInput defaultValue={300} min={90} max={600} step={30} unit="gsm" />
      </FormField>
      <FormField
        label={vi ? "Kiểm tra hợp lệ trực tiếp" : "Live Validation"}
        error={isInvalid ? (vi ? "Tên bản thảo cần ít nhất 3 ký tự" : "Title must be at least 3 chars") : undefined}
        description={!isInvalid ? (vi ? "Hợp lệ — đã sẵn sàng lưu." : "Valid — ready to save.") : undefined}
      >
        <Input value={draftName} onChange={(e) => setDraftName(e.target.value)} aria-invalid={isInvalid} />
      </FormField>
    </div>
  );
}

function ButtonVariantsDemo({ vi }: { vi: boolean }) {
  const [strokes, setStrokes] = React.useState<number>(1);
  const [tinted, setTinted] = React.useState<boolean>(false);
  const [dashed, setDashed] = React.useState<boolean>(false);
  const [washIdx, setWashIdx] = React.useState<number>(0);
  const [stamped, setStamped] = React.useState<boolean>(false);

  const washColors = [
    "transparent",
    "var(--ink-wash-a)",
    "var(--ink-wash-b)",
    "var(--ink-wash-c)",
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <InkRippleButton variant="primary" size="sm" onClick={() => setStrokes((s) => Math.min(6, s + 1))}>
          {vi ? "Thêm nét mực" : "Add Stroke"}
        </InkRippleButton>
        <Button variant="secondary" size="sm" onClick={() => setTinted((v) => !v)}>
          {vi ? "Đổi giấy" : "Tint Paper"}
        </Button>
        <Button variant="outline" size="sm" onClick={() => setDashed((v) => !v)}>
          {vi ? "Đổi viền" : "Toggle Border"}
        </Button>
        <Button variant="wash" size="sm" onClick={() => setWashIdx((i) => (i + 1) % washColors.length)}>
          {vi ? "Phủ màu nước" : "Cycle Wash"}
        </Button>
        <Button variant="seal" size="sm" onClick={() => setStamped((v) => !v)}>
          {vi ? "Đóng triện" : "Stamp Seal"}
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => {
            setStrokes(0);
            setStamped(false);
            setWashIdx(0);
          }}
        >
          {vi ? "Xóa mực" : "Clear Ink"}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setStrokes(1);
            setTinted(false);
            setDashed(false);
            setWashIdx(0);
            setStamped(false);
          }}
        >
          {vi ? "Đặt lại" : "Reset"}
        </Button>
      </div>

      {/* Real live proof sheet mutated by every button above */}
      <div
        data-testid="button-proof-sheet"
        data-strokes={String(strokes)}
        data-stamped={String(stamped)}
        data-wash={String(washIdx)}
        className={`flex min-h-[60px] items-center justify-between gap-3 border px-3.5 py-2.5 transition-colors [border-radius:var(--ink-radius-sm)] ${
          dashed ? "border-dashed border-[var(--ink-border)]" : "border-solid border-[var(--ink-border-subtle)]"
        } ${tinted ? "bg-[var(--ink-surface-alt)]" : "bg-[var(--ink-surface)]"}`}
        style={{ backgroundImage: washIdx > 0 ? `radial-gradient(ellipse at 30% 50%, ${washColors[washIdx]}, transparent 75%)` : undefined }}
      >
        <svg viewBox="0 0 180 34" className="h-8 w-44" aria-label={vi ? `${strokes} nét mực thử` : `${strokes} sample ink strokes`}>
          {Array.from({ length: strokes }).map((_, idx) => (
            <path
              key={idx}
              d={`M ${8 + idx * 4} ${8 + idx * 4.5} Q ${88} ${3 + (idx % 2 === 0 ? 14 : 2)}, ${170 - idx * 3} ${9 + idx * 4}`}
              fill="none"
              stroke="var(--ink-fg)"
              strokeWidth={2.2 - idx * 0.2}
              strokeLinecap="round"
            />
          ))}
        </svg>
        <div className="flex items-center gap-2">
          <span className="ink-tabular text-xs text-[var(--ink-muted)]">
            {strokes} {vi ? "nét" : strokes === 1 ? "stroke" : "strokes"}
          </span>
          {stamped ? <WoodblockSeal text={vi ? "ẤN\nSON" : "SEAL"} size={34} /> : null}
        </div>
      </div>
    </div>
  );
}

function ProgressInteractiveDemo({ vi }: { vi: boolean }) {
  const [carving, setCarving] = React.useState(78);
  const [glaze, setGlaze] = React.useState(52);
  return (
    <div className="space-y-3">
      <Progress value={carving} label={vi ? "Hoàn thiện bản khắc" : "Carving Progress"} showValue fillStyle="hatch" />
      <Progress value={glaze} label={vi ? "Phủ lớp màu nước" : "Watercolor Glaze"} showValue fillStyle="solid" />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => { setCarving((v) => Math.max(0, v - 15)); setGlaze((v) => Math.max(0, v - 10)); }}>
          −15%
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setCarving((v) => Math.min(100, v + 15)); setGlaze((v) => Math.min(100, v + 10)); }}>
          +15%
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setCarving(78); setGlaze(52); }}>
          {vi ? "Đặt lại" : "Reset"}
        </Button>
      </div>
    </div>
  );
}

function DialogInteractiveDemo({ vi }: { vi: boolean }) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [savedTitle, setSavedTitle] = React.useState<string>(
    vi ? "Tập Ký Họa Hồ Tây" : "West Lake Sketchbook",
  );
  const [err, setErr] = React.useState<string | null>(null);

  const handleSave = () => {
    const clean = draft.trim();
    if (clean.length < 2) {
      setErr(vi ? "Nhập tên tập ký họa tối thiểu 2 ký tự." : "Enter at least 2 characters.");
      return;
    }
    setSavedTitle(clean);
    setDraft("");
    setErr(null);
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) setErr(null); }}>
        <DialogTrigger render={<Button variant="primary" size="sm" />}>
          {vi ? "Mở Hộp Thoại" : "Open Dialog"}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{vi ? "Đổi Tên Sổ Ký Họa" : "Rename Sketchbook"}</DialogTitle>
            <DialogDescription>
              {vi ? "Nhấn Escape hoặc Hủy để thoát và trả focus về nút mở." : "Press Escape or Cancel to dismiss and return focus to trigger."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Input
              value={draft}
              onChange={(e) => { setDraft(e.target.value); setErr(null); }}
              placeholder={vi ? "Ví dụ: Ký họa sen tháng Sáu..." : "e.g. June Lotus Field Notes..."}
              aria-label={vi ? "Tên tập ký họa" : "Sketchbook title"}
            />
            {err ? <p role="alert" className="text-xs text-[var(--ink-danger)]">{err}</p> : null}
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" size="sm" />}>{vi ? "Hủy" : "Cancel"}</DialogClose>
            <Button variant="primary" size="sm" onClick={handleSave}>{vi ? "Lưu tên" : "Save title"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <span role="status" className="text-xs text-[var(--ink-muted)]">
        {vi ? `Sổ hiện tại: ${savedTitle}` : `Active book: ${savedTitle}`}
      </span>
    </div>
  );
}

function AlertDialogInteractiveDemo({ vi }: { vi: boolean }) {
  const [sealed, setSealed] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline" size="sm" />}>
            {vi ? "Mở AlertDialog" : "Open AlertDialog"}
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>{vi ? "Xác nhận đóng ấn?" : "Seal this edition?"}</AlertDialogTitle>
            <AlertDialogDescription>
              {vi ? "Trạng thái bản in mẫu sẽ chuyển sang Đã đóng ấn (cục bộ)." : "The sample proof status will update to Sealed locally."}
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button variant="outline" size="sm" />}>{vi ? "Hủy" : "Cancel"}</AlertDialogClose>
              <AlertDialogClose render={<Button variant="seal" size="sm" onClick={() => setSealed(true)} />}>
                {vi ? "Đóng Triện" : "Stamp"}
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        {sealed ? (
          <Button size="sm" variant="ghost" onClick={() => setSealed(false)}>
            {vi ? "Mở lại nháp" : "Reset"}
          </Button>
        ) : null}
      </div>
      <Badge variant={sealed ? "seal" : "default"}>
        {sealed ? (vi ? "Đã đóng ấn" : "Sealed") : vi ? "Bản nháp" : "Draft"}
      </Badge>
    </div>
  );
}

function DropdownMenuInteractiveDemo({ vi }: { vi: boolean }) {
  const initialSheets = React.useMemo(
    () => [{ id: 1, label: vi ? "Tờ mẫu #1 · Cành sen" : "Sheet #1 · Lotus", sealed: false }],
    [vi],
  );
  const [sheets, setSheets] = React.useState(initialSheets);
  const [history, setHistory] = React.useState<typeof initialSheets[]>([]);

  const applyUpdate = (updater: (prev: typeof initialSheets) => typeof initialSheets) => {
    setSheets((prev) => {
      setHistory((h) => [...h.slice(-9), prev]);
      return updater(prev);
    });
  };

  const handleUndo = () => {
    setHistory((h) => {
      const last = h[h.length - 1];
      if (!last) return h;
      setSheets(last);
      return h.slice(0, -1);
    });
  };

  const exportSpecimenSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80"><rect width="240" height="80" fill="#fbf8f1" stroke="#181411" stroke-width="2"/><text x="16" y="46" font-family="serif" font-size="16" fill="#181411">Inkwell Sheets: ${sheets.length}</text></svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inkwell-menu-sheets.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
            {vi ? "Tùy chọn ▾" : "Actions ▾"}
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={() =>
                applyUpdate((prev) => prev.map((s, idx) => (idx === 0 ? { ...s, sealed: !s.sealed } : s)))
              }
            >
              {vi ? "Đóng triện đỏ" : "Apply Red Seal"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                applyUpdate((prev) => [
                  ...prev,
                  {
                    id: prev.length + 1,
                    label: vi ? `Tờ mẫu #${prev.length + 1} · Bản sao` : `Sheet #${prev.length + 1} · Copy`,
                    sealed: false,
                  },
                ])
              }
            >
              {vi ? "Nhân bản trang" : "Duplicate Sheet"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={exportSpecimenSvg}>
              {vi ? "Xuất tệp SVG" : "Export SVG"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="outline" disabled={history.length === 0} onClick={handleUndo}>
            {vi ? "Hoàn tác" : "Undo"}
          </Button>
          {sheets.length > 1 || sheets[0]?.sealed ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setHistory([]);
                setSheets(initialSheets);
              }}
            >
              {vi ? "Đặt lại" : "Reset"}
            </Button>
          ) : null}
        </div>
      </div>

      <ul className="space-y-1.5" data-testid="dropdown-sheets-list">
        {sheets.map((sheet) => (
          <li key={sheet.id} className="ink-well flex items-center justify-between gap-2 px-3 py-1.5 text-xs">
            <span className="font-medium text-[var(--ink-fg)]">{sheet.label}</span>
            {sheet.sealed ? <WoodblockSeal text={vi ? "SON" : "SEAL"} size={26} /> : <span className="text-[var(--ink-muted)]">{vi ? "Chưa triện" : "Unsealed"}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContextMenubarInteractiveDemo({ vi }: { vi: boolean }) {
  const [layers, setLayers] = React.useState<string[]>([vi ? "Nét chì phác" : "Graphite sketch"]);
  const [sealChecked, setSealChecked] = React.useState(true);
  const [hasWash, setHasWash] = React.useState(false);

  const exportLayersSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80"><rect width="240" height="80" fill="#fbf8f1" stroke="#181411" stroke-width="2"/><text x="16" y="46" font-family="serif" font-size="14" fill="#181411">Layers: ${layers.length}</text></svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inkwell-layers.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-3">
      <Menubar
        menus={[
          {
            id: "file",
            label: vi ? "Tệp" : "File",
            items: [
              {
                id: "new",
                label: vi ? "Thêm lớp vẽ" : "Add Sketch Layer",
                shortcut: "⌘N",
                onSelect: () => setLayers((prev) => [...prev, vi ? `Lớp nét #${prev.length + 1}` : `Ink Layer #${prev.length + 1}`]),
              },
              { id: "exp", label: vi ? "Xuất SVG" : "Export SVG", shortcut: "⌘E", onSelect: exportLayersSvg },
            ],
          },
          {
            id: "edit",
            label: vi ? "Sửa" : "Edit",
            items: [
              { id: "undo", label: vi ? "Gỡ lớp cuối" : "Remove Last Layer", shortcut: "⌘Z", onSelect: () => setLayers((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev)) },
              {
                id: "clear",
                label: vi ? "Đặt lại trang" : "Reset Sheet",
                destructive: true,
                separatorBefore: true,
                onSelect: () => {
                  setLayers([vi ? "Nét chì phác" : "Graphite sketch"]);
                  setSealChecked(false);
                  setHasWash(false);
                },
              },
            ],
          },
        ]}
      />
      <ContextMenu
        items={[
          {
            id: "stamp",
            label: vi ? "Đóng triện mộc bản" : "Stamp Woodblock Seal",
            shortcut: "S",
            checked: sealChecked,
            onSelect: () => setSealChecked((v) => !v),
          },
          {
            id: "wash",
            label: vi ? "Phủ lớp màu nước" : "Toggle Watercolor Wash",
            shortcut: "W",
            checked: hasWash,
            onSelect: () => setHasWash((v) => !v),
          },
          {
            id: "del",
            label: vi ? "Gỡ lớp cuối" : "Remove Last Layer",
            destructive: true,
            separatorBefore: true,
            onSelect: () => setLayers((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev)),
          },
        ]}
      >
        <div
          data-testid="context-canvas"
          className={`ink-surface flex flex-wrap items-center justify-between gap-2 border-dashed p-3 text-xs ${hasWash ? "ink-wash" : ""}`}
        >
          <div className="space-y-1">
            <div className="font-medium text-[var(--ink-fg)]">
              {vi ? `Lớp hiện có (${layers.length}): ` : `Active layers (${layers.length}): `}
              <span className="text-[var(--ink-muted)]">{layers.join(" · ")}</span>
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">
              {vi ? "Nhấp chuột phải khung này hoặc dùng thanh Tệp/Sửa phía trên" : "Right-click this canvas or use the File/Edit menubar above"}
            </div>
          </div>
          {sealChecked ? <WoodblockSeal text={vi ? "MỰC" : "INK"} size={30} /> : null}
        </div>
      </ContextMenu>
    </div>
  );
}

function EmptyStateInteractiveDemo({ vi }: { vi: boolean }) {
  const [sketches, setSketches] = React.useState<string[]>([]);
  if (sketches.length > 0) {
    return (
      <div className="space-y-3">
        <ul className="space-y-1.5 text-xs">
          {sketches.map((name) => (
            <li key={name} className="ink-well flex items-center justify-between px-3 py-2 font-medium text-[var(--ink-fg)]">
              <span>{name}</span>
              <Badge variant="wash">{vi ? "Mới tạo" : "Created"}</Badge>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              setSketches((prev) => [
                ...prev,
                vi ? `Phác thảo sen #${prev.length + 1}` : `Lotus Study #${prev.length + 1}`,
              ])
            }
          >
            {vi ? "Thêm bản nữa" : "Add another"}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSketches([])}>
            {vi ? "Xóa hết về trạng thái rỗng" : "Reset to empty"}
          </Button>
        </div>
      </div>
    );
  }
  return (
    <EmptyState
      size="sm"
      title={vi ? "Trang giấy còn trắng" : "A fresh sheet of paper"}
      description={
        vi
          ? "Chưa có bản phác thảo nào trong ngăn này."
          : "No sketches live in this folder yet."
      }
      action={
        <Button
          size="sm"
          variant="primary"
          onClick={() => setSketches([vi ? "Phác thảo sen #1" : "Lotus Study #1"])}
        >
          {vi ? "Tạo bản phác mới" : "New sketch"}
        </Button>
      }
      secondaryAction={
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            setSketches([
              vi ? "Mẫu mặc định · Cành sen" : "Sample · Lotus Stem",
              vi ? "Mẫu mặc định · Triện Đông Hồ" : "Sample · Đông Hồ Seal",
            ])
          }
        >
          {vi ? "Nạp dữ liệu mẫu" : "Load sample data"}
        </Button>
      }
    />
  );
}

function OtpDemo() {
  const [code, setCode] = React.useState("281");
  return (
    <div className="space-y-2">
      <OtpInput value={code} onChange={setCode} />
      <div className="ink-font-mono text-xs text-[var(--ink-muted)]">Value: {code || "(empty)"}</div>
    </div>
  );
}

export const UI_SHOWCASE_ITEMS: ShowcaseItemDef[] = [
  // Foundation (2)
  {
    slug: "inkwell-provider",
    kind: "ui",
    category: "Foundation",
    categoryVi: "Nền Tảng",
    title: "InkwellProvider (Scoped Stages)",
    titleVi: "InkwellProvider (Cô Lập Chất Liệu)",
    description: "Switch 5 art mediums × Light/Dark globally or inside isolated target='self' preview stages.",
    descriptionVi: "Đổi 5 chất liệu × Sáng/Tối toàn cục hoặc cô lập từng vùng bằng target='self'.",
    span: "full",
    code: `<InkwellProvider target="self" theme="woodblock" mode="light">\n  <Button variant="seal">Đông Hồ</Button>\n</InkwellProvider>`,
    render: () => (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {(["ink", "draft", "watercolor", "woodblock", "chalk"] as const).map((th) => (
          <InkwellProvider
            key={th}
            target="self"
            theme={th}
            mode={th === "chalk" ? "dark" : "light"}
            className="ink-stage-bare p-2"
          >
            <div className="ink-frame flex items-center justify-between p-2.5 text-xs">
              <span className="ink-font-display font-bold">{th}</span>
              <Badge variant="accent">live</Badge>
            </div>
          </InkwellProvider>
        ))}
      </div>
    ),
  },
  {
    slug: "ink-icons",
    kind: "ui",
    category: "Foundation",
    categoryVi: "Nền Tảng",
    title: `Hand-Drawn Ink Icons (${INK_ICON_NAMES.length})`,
    titleVi: `Bộ ${INK_ICON_NAMES.length} Icon Vẽ Tay Hữu Cơ`,
    description: "Custom calligraphic SVG icons with rounded caps — zero pixel squares.",
    descriptionVi: "Icon SVG nét đầu tròn mềm mại tự thiết kế — tuyệt đối không ô vuông pixel.",
    span: "full",
    code: `import { LotusIcon, FountainPenIcon, SealStampIcon } from "inkwell-ui/icons";\n\n<LotusIcon size={24} />`,
    render: (locale) => <IconsBrowserDemo vi={locale === "vi"} />,
  },

  // Actions & Buttons (3)
  {
    slug: "button",
    kind: "ui",
    category: "Actions",
    categoryVi: "Nút & Hành Động",
    title: "Button & InkRippleButton",
    titleVi: "Button & Nút Loang Mực",
    description: "Tactile hand-drawn buttons with ink-drop ripples, wash, and woodblock seal variants.",
    descriptionVi: "Nút bấm vẽ tay có hiệu ứng giọt mực loang, nền màu nước và triện mộc bản.",
    code: `<InkRippleButton variant="primary">Chấm Mực</InkRippleButton>\n<Button variant="seal">Đóng Triện</Button>`,
    render: (locale) => <ButtonVariantsDemo vi={locale === "vi"} />,
  },
  {
    slug: "action-button",
    kind: "ui",
    category: "Actions",
    categoryVi: "Nút & Hành Động",
    title: "ActionButton & HoldButton",
    titleVi: "ActionButton & Nút Nhấn-Giữ",
    description: "Async stateful button (idle → loading → success) plus press-and-hold ink fill confirmation.",
    descriptionVi: "Nút đa trạng thái tự động và nút nhấn-giữ tô mực đầy khung xác nhận.",
    code: `<ActionButton onAction={saveSketch}>Save Sketch</ActionButton>\n<HoldButton onConfirm={stampSeal}>Hold to Seal</HoldButton>`,
    render: (locale) => <ActionButtonDemo vi={locale === "vi"} />,
  },
  {
    slug: "toggle-group",
    kind: "ui",
    category: "Actions",
    categoryVi: "Nút & Hành Động",
    title: "ToggleGroup",
    titleVi: "ToggleGroup (Nhóm Nút Bật)",
    description: "Accessible toggle button group powered by Base UI for tool or brush mode switches.",
    descriptionVi: "Nhóm nút chọn công cụ vẽ xây dựng trên Base UI.",
    code: `<ToggleGroup defaultValue={["ink"]}>\n  <ToggleGroupItem value="ink">Ink</ToggleGroupItem>\n  <ToggleGroupItem value="wash">Wash</ToggleGroupItem>\n</ToggleGroup>`,
    render: () => (
      <ToggleGroup defaultValue={["ink"]}>
        <ToggleGroupItem value="ink">Ink</ToggleGroupItem>
        <ToggleGroupItem value="wash">Wash</ToggleGroupItem>
        <ToggleGroupItem value="hatch">Hatch</ToggleGroupItem>
      </ToggleGroup>
    ),
  },

  // Forms & Inputs (17)
  {
    slug: "input",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Input",
    titleVi: "Input (Ô Nhập Vẽ Tay)",
    description: "Sketchbook framed input and dashed notebook underline input.",
    descriptionVi: "Ô nhập khung giấy vẽ tay và kiểu gạch chân sổ tay.",
    code: `<Input placeholder="Artwork title..." />\n<Input variant="underline" placeholder="Notebook margin note..." />`,
    render: (locale) => (
      <div className="space-y-2.5">
        <Input defaultValue={locale === "vi" ? "Hồ Sen Mùa Thu" : "Autumn Lotus Study"} />
        <Input variant="underline" placeholder={locale === "vi" ? "Ghi chú gạch chân..." : "Notebook underline note..."} />
      </div>
    ),
  },
  {
    slug: "textarea",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Textarea (Ruled Paper)",
    titleVi: "Textarea (Giấy Kẻ Dòng)",
    description: "Multi-line sketchbook textarea with optional ruled notebook lines.",
    descriptionVi: "Ô nhập nhiều dòng có tùy chọn kẻ ngang như trang vở.",
    code: `<Textarea ruled rows={3} defaultValue="Pha vàng hoa hoè..." />`,
    render: (locale) => (
      <Textarea
        ruled
        rows={3}
        defaultValue={
          locale === "vi"
            ? "Pha thêm một chút vàng hoa hoè vào nền giấy điệp để tăng độ ấm."
            : "Blend warm pagoda-tree ochre into the cold-press wash for morning light."
        }
      />
    ),
  },
  {
    slug: "label",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Label",
    titleVi: "Label (Nhãn Trường)",
    description: "Handwritten semantic form label with optional vermilion required mark.",
    descriptionVi: "Nhãn biểu mẫu nét chữ tay kèm dấu bắt buộc màu đỏ son.",
    code: `<Label htmlFor="title" requiredMark>Tên tác phẩm</Label>`,
    render: (locale) => (
      <div className="space-y-1.5">
        <Label htmlFor="demo-lbl" requiredMark>{locale === "vi" ? "Tên tác phẩm" : "Artwork Title"}</Label>
        <Input id="demo-lbl" placeholder={locale === "vi" ? "Nhập tên bức tranh..." : "Enter title..."} />
      </div>
    ),
  },
  {
    slug: "form-field",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "FormField, Password, Search & Number",
    titleVi: "FormField, Mật Khẩu, Tìm & Số",
    description: "FormField error/description wrapper plus PasswordInput, SearchInput, and stepper NumberInput.",
    descriptionVi: "Trọn bộ bọc nhãn lỗi FormField, PasswordInput, SearchInput và NumberInput tăng giảm.",
    span: "full",
    code: `<FormField label="Paper Weight"><NumberInput defaultValue={300} unit="gsm" /></FormField>`,
    render: (locale) => <FormFieldDemo vi={locale === "vi"} />,
  },
  {
    slug: "input-group",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "InputGroup",
    titleVi: "InputGroup (Ô Kèm Icon/Đơn Vị)",
    description: "Unified sketchy input frame with hand-drawn icons, prefixes, and trailing units.",
    descriptionVi: "Ghép icon vẽ tay, tiền tố và đơn vị trong cùng một khung nét tay.",
    code: `<InputGroup>\n  <InputGroupAddon><FountainPenIcon size={14} /></InputGroupAddon>\n  <InputGroupInput placeholder="inkwell.dev/..." />\n</InputGroup>`,
    render: () => (
      <div className="space-y-2.5">
        <InputGroup>
          <InputGroupAddon>
            <FountainPenIcon size={14} />
            <span>https://</span>
          </InputGroupAddon>
          <InputGroupInput defaultValue="inkwell-ui.dev/atelier" />
          <InputGroupAddon position="right">.vn</InputGroupAddon>
        </InputGroup>
      </div>
    ),
  },
  {
    slug: "checkbox",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Checkbox",
    titleVi: "Checkbox (Ô Kiểm Vẽ Tay)",
    description: "Accessible Base UI checkbox with calligraphic checkmark stroke.",
    descriptionVi: "Ô chọn trợ năng Base UI kèm dấu tích nét bút mực.",
    code: `<Checkbox defaultChecked label="Double-stroke borders" />`,
    render: (locale) => (
      <div className="flex flex-wrap gap-4">
        <Checkbox defaultChecked label={locale === "vi" ? "Nét vẽ đôi" : "Double-stroke"} />
        <Checkbox label={locale === "vi" ? "Bóng gạch chéo" : "Cross-hatching"} />
      </div>
    ),
  },
  {
    slug: "switch",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Switch",
    titleVi: "Switch (Công Tắc)",
    description: "Organic pill switch powered by Base UI with tactile ink toggle sound.",
    descriptionVi: "Công tắc bầu hữu cơ xây trên Base UI kèm âm thanh giấy.",
    code: `<Switch defaultChecked label="Paper foley audio" />`,
    render: (locale) => (
      <div className="flex flex-wrap gap-4">
        <Switch defaultChecked label={locale === "vi" ? "Âm thanh bút giấy" : "Paper foley"} />
        <Switch label={locale === "vi" ? "Lưới phác thảo" : "Drafting grid"} />
      </div>
    ),
  },
  {
    slug: "radio-group",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "RadioGroup",
    titleVi: "RadioGroup (Chọn Đơn)",
    description: "Accessible Base UI radio group with hand-inked circular dots.",
    descriptionVi: "Nhóm chọn đơn với chấm mực tròn hữu cơ.",
    code: `<RadioGroup defaultValue="hand">\n  <RadioItem value="subtle" label="Subtle" />\n  <RadioItem value="hand" label="Hand-drawn" />\n</RadioGroup>`,
    render: (locale) => (
      <RadioGroup defaultValue="hand" className="flex-row flex-wrap gap-4">
        <RadioItem value="subtle" label={locale === "vi" ? "Mảnh" : "Subtle"} />
        <RadioItem value="hand" label={locale === "vi" ? "Vẽ tay" : "Hand-drawn"} />
        <RadioItem value="expressive" label={locale === "vi" ? "Phóng khoáng" : "Expressive"} />
      </RadioGroup>
    ),
  },
  {
    slug: "select",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Select",
    titleVi: "Select (Danh Sách Chọn)",
    description: "Base UI select dropdown styled as a floating sketchbook sheet.",
    descriptionVi: "Hộp chọn thả xuống dạng trang sổ phác thảo.",
    code: `<Select defaultValue="dongho">...</Select>`,
    render: () => <SelectDemo />,
  },
  {
    slug: "combobox",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Combobox",
    titleVi: "Combobox (Chọn Có Tìm Kiếm)",
    description: "Searchable single or multi-select combobox with watercolor tag chips.",
    descriptionVi: "Ô chọn nhiều mục có bộ lọc tìm kiếm tức thì và thẻ màu nước.",
    code: `<Combobox multiple options={pigments} defaultValue={["son", "cham"]} />`,
    render: () => (
      <Combobox
        multiple
        value={undefined}
        placeholder="Pick natural pigments..."
        options={[
          { value: "son", label: "Đỏ Sỏi Son", hint: "Thiên Thai vermilion" },
          { value: "hoa-hoe", label: "Vàng Hoa Hoè", hint: "Pagoda ochre" },
          { value: "cham", label: "Xanh Lá Chàm", hint: "Indigo leaf" },
          { value: "than", label: "Đen Than Lá Tre", hint: "Bamboo ash" },
        ]}
      />
    ),
  },
  {
    slug: "slider",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Slider",
    titleVi: "Slider (Thanh Trượt)",
    description: "Base UI tactile slider with hand-drawn track and ink thumb.",
    descriptionVi: "Thanh trượt điều chỉnh độ ẩm cọ hoặc độ thô nét vẽ.",
    code: `<Slider value={68} min={0} max={100} />`,
    render: (locale) => <SliderDemo vi={locale === "vi"} />,
  },
  {
    slug: "otp-input",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "OtpInput",
    titleVi: "OtpInput (6 Ô Mã Xác Thực)",
    description: "6 hand-ruled verification slots with auto-advance and paste distribution.",
    descriptionVi: "6 ô mã xác thực kẻ tay hỗ trợ dán mã tự điền và phím mũi tên.",
    code: `<OtpInput length={6} onComplete={verifyCode} />`,
    render: () => <OtpDemo />,
  },
  {
    slug: "secret-field",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "SecretField",
    titleVi: "SecretField (Trường Khóa Bí Mật)",
    description: "Masked API key or studio token with reveal eye toggle and copy feedback.",
    descriptionVi: "Hiển thị khóa bí mật có nút ẩn/hiện và sao chép 1 chạm.",
    code: `<SecretField label="Atelier MCP Key" value="ink_live_dongho_987654321" />`,
    render: (locale) => (
      <SecretField
        label={locale === "vi" ? "Khóa Studio MCP" : "Atelier MCP Key"}
        value="ink_live_dongho_giaydiep_2026"
      />
    ),
  },
  {
    slug: "tag-input",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "TagInput",
    titleVi: "TagInput (Nhãn Màu Nước)",
    description: "Editable watercolor-tinted tag pills with Enter/comma creation and quick suggestions.",
    descriptionVi: "Nhập nhãn dán tô màu nước hỗ trợ gợi ý thêm nhanh.",
    code: `<TagInput suggestions={["Giấy Điệp", "Sumi-e", "Chalk"]} />`,
    render: () => (
      <TagInput
        defaultValue={["Đông Hồ", "Watercolor"]}
        suggestions={["Giấy Điệp", "Sumi-e", "Draft 2B"]}
      />
    ),
  },
  {
    slug: "file-dropzone",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "FileDropzone",
    titleVi: "FileDropzone (Kéo Thả Tranh/Tệp)",
    description: "Dashed hand-drawn dropzone with file validation, size badges, and remove controls.",
    descriptionVi: "Khung nét đứt kéo thả tranh vẽ/tệp kèm kiểm tra dung lượng.",
    code: `<FileDropzone accept="image/*,.svg" maxSizeMb={10} />`,
    render: () => (
      <FileDropzone
        initialFiles={[
          { id: "init-1", name: "dong-ho-lotus-plate.svg", size: 48200, type: "image/svg+xml" },
        ]}
      />
    ),
  },
  {
    slug: "calendar",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "Calendar",
    titleVi: "Calendar (Lịch Khoanh Mực Đỏ)",
    description: "Hand-drawn calendar circling selected dates with deterministic sketchEllipse red ink.",
    descriptionVi: "Lịch vẽ tay khoanh tròn ngày chọn bằng mực son và dấu chấm sự kiện.",
    code: `<Calendar locale="vi" selected={date} onSelect={setDate} />`,
    render: (locale) => <CalendarDemo vi={locale === "vi"} />,
  },
  {
    slug: "date-picker",
    kind: "ui",
    category: "Forms",
    categoryVi: "Biểu Mẫu",
    title: "DatePicker",
    titleVi: "DatePicker (Bộ Chọn Ngày)",
    description: "Sketchbook date trigger opening a Base UI popover with interactive Calendar and Today/Clear.",
    descriptionVi: "Nút chọn ngày mở hộp lịch vẽ tay kèm nút Hôm nay & Xóa.",
    code: `<DatePicker locale="vi" onChange={setDate} />`,
    render: (locale) => <DatePicker locale={locale} />,
  },

  // Feedback & Status (8)
  {
    slug: "alert",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Alert",
    titleVi: "Alert (Thông Báo Nội Tuyến)",
    description: "Hand-framed semantic inline alert banners in 5 pigment tones.",
    descriptionVi: "Hộp thông báo nội tuyến với 5 sắc tố ngữ nghĩa.",
    code: `<Alert variant="info" title="Pigment Tip">Contrast >= 4.5:1 across all 10 modes.</Alert>`,
    render: (locale) => (
      <div className="space-y-2.5">
        <Alert variant="info" title={locale === "vi" ? "Mẹo phối sắc tố" : "Pigment Tip"}>
          {locale === "vi" ? "Tương phản >= 4.5:1 trên toàn bộ 10 chế độ." : "Contrast >= 4.5:1 across all 10 medium modes."}
        </Alert>
        <Alert variant="success" title={locale === "vi" ? "Đã đóng ấn" : "Edition Sealed"}>
          {locale === "vi" ? "Bản khắc gỗ đã sẵn sàng xuất bản." : "Woodblock proof passed visual verification."}
        </Alert>
      </div>
    ),
  },
  {
    slug: "announcement-bar",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "AnnouncementBar",
    titleVi: "AnnouncementBar (Dải Thông Báo Lượn Sóng)",
    description: "Wavy hand-drawn announcement banner with countdown pill, CTA, and dismiss.",
    descriptionVi: "Dải thông báo có viền lượn sóng vẽ tay, đếm ngược và nút CTA.",
    span: "full",
    code: `<AnnouncementBar badge="v2.4.0" message="114 hand-drawn registry items live!" countdownLabel="114 items" actionLabel="Registry" />`,
    render: (locale) => (
      <AnnouncementBar
        badge="v2.4.0"
        tone="wash"
        countdownLabel="114 items"
        message={
          locale === "vi"
            ? "Inkwell UI v2.4.0 gồm 114 mục registry vẽ tay, màu nước và mộc bản Đông Hồ."
            : "Inkwell UI v2.4.0 ships 114 hand-drawn, watercolor & Đông Hồ registry items."
        }
        actionLabel={locale === "vi" ? "Xem Registry" : "Explore Registry"}
        actionHref={`${import.meta.env.BASE_URL || "/"}r/registry.json`}
      />
    ),
  },
  {
    slug: "badge",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Badge",
    titleVi: "Badge (Nhãn Đóng Dấu)",
    description: "Organic pill & seal badges across semantic and craft tones.",
    descriptionVi: "Nhãn trạng thái dạng viên bầu và triện đỏ.",
    code: `<Badge variant="seal">Đông Hồ</Badge>\n<Badge variant="wash">Watercolor</Badge>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <Badge>Default</Badge>
        <Badge variant="accent">Inkwell</Badge>
        <Badge variant="secondary">Woodblock</Badge>
        <Badge variant="wash">Watercolor</Badge>
        <Badge variant="seal">Đông Hồ</Badge>
        <Badge variant="success">Ready</Badge>
        <Badge variant="warning">Draft</Badge>
        <Badge variant="danger">Alert</Badge>
      </div>
    ),
  },
  {
    slug: "progress",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Progress",
    titleVi: "Progress (Thanh Tiến Độ Gạch Chéo)",
    description: "Hand-framed progress bar with solid ink or pen cross-hatching fill.",
    descriptionVi: "Thanh tiến độ tô mực hoặc gạch chéo kiểu bút mực.",
    code: `<Progress value={78} label="Sketch Progress" showValue fillStyle="hatch" />`,
    render: (locale) => <ProgressInteractiveDemo vi={locale === "vi"} />,
  },
  {
    slug: "skeleton",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Skeleton",
    titleVi: "Skeleton (Khung Chờ Vẽ Tay)",
    description: "Warm pulsing paper placeholder shimmer while sketches load.",
    descriptionVi: "Khung chờ giấy ấm mượt mà khi đang tải dữ liệu.",
    code: `<Skeleton className="h-6 w-48" />`,
    render: () => (
      <div className="space-y-2">
        <Skeleton className="h-5 w-44" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    ),
  },
  {
    slug: "spinner",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Spinner",
    titleVi: "Spinner (Vòng Xoay Mực)",
    description: "Organic calligraphy brush ring loader in multiple sizes.",
    descriptionVi: "Vòng xoay nét cọ mực hữu cơ với nhiều kích thước.",
    code: `<Spinner size={28} />`,
    render: () => (
      <div className="flex items-center gap-4">
        <Spinner size={18} />
        <Spinner size={26} />
        <Spinner size={36} />
      </div>
    ),
  },
  {
    slug: "toast",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "Toast",
    titleVi: "Toast (Ghi Chú Ghim Góc)",
    description: "Pinned paper-note toast queue with semantic colors and auto-dismiss.",
    descriptionVi: "Thông báo dạng tờ giấy ghim góc màn hình tự đóng.",
    code: `const { toast } = useInkwellToast();\ntoast({ title: "Saved!", variant: "success" });`,
    render: (locale) => <ToastDemo vi={locale === "vi"} />,
  },
  {
    slug: "animated-number",
    kind: "ui",
    category: "Feedback",
    categoryVi: "Phản Hồi & Trạng Thái",
    title: "AnimatedNumber & Countdown",
    titleVi: "AnimatedNumber & Bảng Đếm Ngược",
    description: "Smooth animated tabular counter plus 4 sketchy framed countdown tiles.",
    descriptionVi: "Con số chạy mượt và 4 khung đếm ngược vẽ bằng nét SVG.",
    code: `<AnimatedNumber value={1248} prefix="₫" />\n<Countdown initialSeconds={86400} />`,
    render: (locale) => <AnimatedNumberDemo vi={locale === "vi"} />,
  },

  // Overlays & Menus (9)
  {
    slug: "dialog",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "Dialog",
    titleVi: "Dialog (Hộp Thoại)",
    description: "Accessible Base UI modal dialog framed as a sketchbook folio sheet.",
    descriptionVi: "Hộp thoại trợ năng Base UI bẫy tiêu điểm và hỗ trợ ESC.",
    code: `<Dialog><DialogTrigger render={<Button />}>Open</DialogTrigger><DialogContent>...</DialogContent></Dialog>`,
    render: (locale) => <DialogInteractiveDemo vi={locale === "vi"} />,
  },
  {
    slug: "alert-dialog",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "AlertDialog",
    titleVi: "AlertDialog (Xác Nhận)",
    description: "Confirmation modal for irreversible studio actions like stamping or deleting.",
    descriptionVi: "Hộp xác nhận hành động quan trọng như đóng ấn hoặc xóa.",
    code: `<AlertDialog>...</AlertDialog>`,
    render: (locale) => <AlertDialogInteractiveDemo vi={locale === "vi"} />,
  },
  {
    slug: "drawer",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "Drawer",
    titleVi: "Drawer (Ngăn Giấy Trượt)",
    description: "Pull-up bottom or slide-in side paper drawer with stitched grab handle.",
    descriptionVi: "Tờ giấy trượt từ cạnh dưới hoặc cạnh phải kèm tay cầm khâu chỉ.",
    code: `<Drawer open={open} onOpenChange={setOpen} title="Tools">...</Drawer>`,
    render: (locale) => <DrawerDemo vi={locale === "vi"} />,
  },
  {
    slug: "sheet",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "Sheet",
    titleVi: "Sheet (Ngăn Kéo Cạnh)",
    description: "Slide-over side panel inheriting the active medium paper texture.",
    descriptionVi: "Ngăn kéo trượt cạnh màn hình thừa hưởng vân giấy chủ đề.",
    code: `<Sheet><SheetTrigger render={<Button />}>Open Sheet</SheetTrigger><SheetContent>...</SheetContent></Sheet>`,
    render: (locale) => (
      <Sheet>
        <SheetTrigger render={<Button variant="wash" size="sm" />}>
          {locale === "vi" ? "Mở Sheet" : "Open Sheet"}
        </SheetTrigger>
        <SheetContent>
          <h3 className="ink-font-display text-xl font-bold">{locale === "vi" ? "Hộp Dụng Cụ Vẽ" : "Artist Tool Sheet"}</h3>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            {locale === "vi" ? "Ngăn kéo trượt mượt từ cạnh phải." : "Slide-over sketchbook drawer."}
          </p>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    slug: "popover",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "Popover",
    titleVi: "Popover (Ghi Chú Nổi)",
    description: "Floating anchored paper note powered by Base UI Popover.",
    descriptionVi: "Ghi chú nổi neo thông minh bằng Base UI Popover.",
    code: `<Popover><PopoverTrigger render={<Button />}>Note</PopoverTrigger><PopoverContent>...</PopoverContent></Popover>`,
    render: (locale) => (
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="sm" />}>
          {locale === "vi" ? "Mở Popover" : "Open Popover"}
        </PopoverTrigger>
        <PopoverContent>
          <div className="ink-font-display font-semibold">{locale === "vi" ? "Ghi chú bên lề" : "Margin Note"}</div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            {locale === "vi" ? "Tự động định vị thông minh không vượt khung nhìn." : "Smart floating positioning powered by Base UI."}
          </p>
        </PopoverContent>
      </Popover>
    ),
  },
  {
    slug: "hover-card",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "HoverCard",
    titleVi: "HoverCard (Thẻ Xem Trước)",
    description: "Rich watercolor margin preview card revealed on hover or focus.",
    descriptionVi: "Thẻ ghi chú xem trước hiện ra khi rê chuột hoặc focus bàn phím.",
    code: `<HoverCard trigger={<span>@dongho</span>}>...</HoverCard>`,
    render: (locale) => (
      <HoverCard
        trigger={
          <span className="inline-flex items-center gap-1.5 border-b-2 border-dashed border-[var(--ink-accent)] pb-0.5 text-sm font-semibold text-[var(--ink-accent)]">
            <LotusIcon size={15} />
            {locale === "vi" ? "Rê chuột xem: Làng Tranh Đông Hồ" : "Hover me: Đông Hồ Craft Village"}
          </span>
        }
      >
        <div className="space-y-1.5">
          <div className="ink-font-display font-bold">Bắc Ninh · Since 16th Century</div>
          <p className="text-xs text-[var(--ink-muted)]">
            {locale === "vi"
              ? "Tranh khắc gỗ trên giấy dó phủ điệp với sắc tố tự nhiên hoàn toàn."
              : "Handmade woodblock prints on scallop-shell paper with 100% mineral pigments."}
          </p>
        </div>
      </HoverCard>
    ),
  },
  {
    slug: "tooltip",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "Tooltip",
    titleVi: "Tooltip (Chú Thích Nhanh)",
    description: "Accessible Base UI tooltip styled as a tiny handwritten margin tag.",
    descriptionVi: "Chú thích nhỏ gọn nét chữ tay khi rê chuột.",
    code: `<Tooltip><TooltipTrigger render={<Button />}>Hover</TooltipTrigger><TooltipContent>Tip!</TooltipContent></Tooltip>`,
    render: (locale) => (
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="sm" />}>
          {locale === "vi" ? "Rê chuột xem Tooltip" : "Hover for Tooltip"}
        </TooltipTrigger>
        <TooltipContent>{locale === "vi" ? "Nét vẽ tay gọn gàng!" : "Handwritten margin tooltip!"}</TooltipContent>
      </Tooltip>
    ),
  },
  {
    slug: "dropdown-menu",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "DropdownMenu",
    titleVi: "DropdownMenu (Menu Thả Xuống)",
    description: "Keyboard-navigable action menu built on Base UI Menu.",
    descriptionVi: "Menu hành động điều khiển bằng bàn phím xây trên Base UI.",
    code: `<DropdownMenu>...</DropdownMenu>`,
    render: (locale) => <DropdownMenuInteractiveDemo vi={locale === "vi"} />,
  },
  {
    slug: "context-menu",
    kind: "ui",
    category: "Overlays",
    categoryVi: "Hộp Thoại & Menu",
    title: "ContextMenu & Menubar",
    titleVi: "ContextMenu & Thanh Menu",
    description: "Right-click ink context menu and classic studio Menubar with shortcuts.",
    descriptionVi: "Menu chuột phải khung mực và thanh Menubar Xưởng Vẽ.",
    code: `<ContextMenu items={items}><div>Right-click here</div></ContextMenu>`,
    render: (locale) => <ContextMenubarInteractiveDemo vi={locale === "vi"} />,
  },

  // Navigation & Layout (15)
  {
    slug: "card",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Card",
    titleVi: "Card (Thẻ Khung Vẽ Tay)",
    description: "Organic hand-drawn card container with Header, Content, and Footer slots.",
    descriptionVi: "Khung thẻ vẽ tay với phần đầu, thân và chân linh hoạt.",
    code: `<Card><CardHeader><CardTitle>Study 01</CardTitle></CardHeader><CardContent>...</CardContent></Card>`,
    render: (locale) => (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{locale === "vi" ? "Phác Thảo Số 01" : "Sketch Folio 01"}</CardTitle>
          <CardDescription>{locale === "vi" ? "Giấy điệp Bắc Ninh · 300gsm" : "Giấy Điệp · 300gsm Cotton"}</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-[var(--ink-muted)]">
          {locale === "vi" ? "Thẻ tự đổi viền, bóng và vân giấy theo chất liệu đang chọn." : "Adapts border stroke, hatching shadow, and paper texture to the active medium."}
        </CardContent>
      </Card>
    ),
  },
  {
    slug: "accordion",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Accordion",
    titleVi: "Accordion (Mục Xếp Gấp)",
    description: "Collapsible Base UI accordion with organic rotating chevrons.",
    descriptionVi: "Danh sách đóng mở trợ năng Base UI.",
    code: `<Accordion defaultValue={["a1"]}>...</Accordion>`,
    render: (locale) => (
      <Accordion defaultValue={["a1"]}>
        <AccordionItem value="a1">
          <AccordionTrigger>{locale === "vi" ? "Tại sao không dùng Pixel Art?" : "Why zero pixel art?"}</AccordionTrigger>
          <AccordionContent>
            {locale === "vi" ? "Tôn vinh nét cong hữu cơ, màu nước và mộc bản Đông Hồ." : "Celebrates organic strokes, watercolor washes, and woodblock craft."}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="a2">
          <AccordionTrigger>{locale === "vi" ? "Có hỗ trợ shadcn Registry?" : "Shadcn Registry compatible?"}</AccordionTrigger>
          <AccordionContent>
            {locale === "vi" ? "Có đầy đủ /r/*.json, CLI và stdio MCP." : "Full /r/*.json registry, CLI installer, and built-in stdio MCP."}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    slug: "collapsible",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Collapsible",
    titleVi: "Collapsible (Mở Rộng Nhẹ)",
    description: "Lightweight disclosure toggle for expandable sketchbook notes.",
    descriptionVi: "Khối ẩn hiện ghi chú kỹ thuật gọn nhẹ.",
    code: `<Collapsible><CollapsibleTrigger>Show note</CollapsibleTrigger><CollapsibleContent>...</CollapsibleContent></Collapsible>`,
    render: (locale) => (
      <Collapsible>
        <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
          {locale === "vi" ? "Xem ghi chú thuật toán ▾" : "Toggle Algorithm Note ▾"}
        </CollapsibleTrigger>
        <CollapsibleContent>
          {locale === "vi" ? "Mulberry32 PRNG bảo đảm đường vẽ ổn định tuyệt đối." : "Mulberry32 seeded PRNG keeps SVG strokes 100% jitter-free."}
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    slug: "tabs",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Tabs",
    titleVi: "Tabs (Thẻ Chuyển Mục)",
    description: "Base UI tabs styled like sketchbook index dividers.",
    descriptionVi: "Thanh chuyển tab lấy cảm hứng từ thẻ phân mục sổ tay.",
    code: `<Tabs defaultValue="ink">...</Tabs>`,
    render: (locale) => (
      <Tabs defaultValue="ink">
        <TabsList>
          <TabsTrigger value="ink">{locale === "vi" ? "Mực Sắt" : "Fountain Ink"}</TabsTrigger>
          <TabsTrigger value="dongho">{locale === "vi" ? "Đông Hồ" : "Đông Hồ"}</TabsTrigger>
        </TabsList>
        <TabsContent value="ink" className="text-xs text-[var(--ink-muted)]">
          Iron-gall ink lines paired with diagonal manga cross-hatching.
        </TabsContent>
        <TabsContent value="dongho" className="text-xs text-[var(--ink-muted)]">
          Scallop-shell giấy điệp paired with vermilion, ochre, and indigo pigments.
        </TabsContent>
      </Tabs>
    ),
  },
  {
    slug: "breadcrumb",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Breadcrumb",
    titleVi: "Breadcrumb (Đường Dẫn)",
    description: "Semantic breadcrumb trail with hand-drawn chevron separators.",
    descriptionVi: "Đường dẫn phân cấp với dấu mũi tên vẽ tay.",
    code: `<Breadcrumb items={[{ label: "Inkwell" }, { label: "Đông Hồ" }]} />`,
    render: (locale) => (
      <Breadcrumb
        items={[
          { label: "Inkwell" },
          { label: locale === "vi" ? "Sổ Ký Họa" : "Sketchbook" },
          { label: locale === "vi" ? "Mộc Bản" : "Woodblock" },
        ]}
      />
    ),
  },
  {
    slug: "pagination",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Pagination",
    titleVi: "Pagination (Phân Trang)",
    description: "Interactive sketchbook page navigator with ellipsis collapsing.",
    descriptionVi: "Bộ chuyển trang sổ tay kèm nút trước/sau.",
    code: `<Pagination page={page} totalPages={6} onPageChange={setPage} />`,
    render: () => <PaginationDemo />,
  },
  {
    slug: "carousel",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Carousel",
    titleVi: "Carousel (Trình Chiếu Trang Sổ)",
    description: "Sketchbook page-turning carousel with hand-drawn arrows and keyboard support.",
    descriptionVi: "Trình chiếu trang sổ ký họa có mũi tên vẽ tay và phím điều hướng.",
    code: `<Carousel slides={slides} />`,
    render: (locale) => (
      <Carousel
        slides={[
          {
            id: "s1",
            title: locale === "vi" ? "Trang 1 · Nét Bút Sắt" : "Plate 1 · Fountain Ink",
            caption: "Deterministic Bézier curves",
            content: <p className="text-sm">Double-stroke pen borders that never wobble across React renders.</p>,
          },
          {
            id: "s2",
            title: locale === "vi" ? "Trang 2 · Màu Nước Loang" : "Plate 2 · Watercolor Bloom",
            caption: "SVG feTurbulence filters",
            content: <p className="text-sm">Translucent washes pooling softly along organic cold-press margins.</p>,
          },
          {
            id: "s3",
            title: locale === "vi" ? "Trang 3 · Mộc Bản Đông Hồ" : "Plate 3 · Đông Hồ Woodblock",
            caption: "Giấy điệp & cinnabar seals",
            content: <p className="text-sm">Mineral pigments inspired by Bắc Ninh folk woodblock prints.</p>,
          },
        ]}
      />
    ),
  },
  {
    slug: "resizable",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Resizable",
    titleVi: "Resizable (Vách Chia Co Giãn)",
    description: "Pointer- and keyboard-draggable notebook spine splitting two panes.",
    descriptionVi: "Vách gáy sổ kéo co giãn thật bằng chuột hoặc phím mũi tên.",
    code: `<ResizablePanelGroup first={<Left />} second={<Right />} />`,
    render: (locale) => (
      <ResizablePanelGroup
        defaultRatio={45}
        first={
          <div className="space-y-1">
            <div className="ink-font-display text-sm font-bold">{locale === "vi" ? "Trang Trái" : "Left Sheet"}</div>
            <p className="text-xs text-[var(--ink-muted)]">
              {locale === "vi" ? "Kéo thanh chấm giữa để đổi tỉ lệ!" : "Drag the center spine handle to resize!"}
            </p>
          </div>
        }
        second={
          <div className="space-y-1">
            <div className="ink-font-display text-sm font-bold">{locale === "vi" ? "Trang Phải" : "Right Canvas"}</div>
            <p className="text-xs text-[var(--ink-muted)]">
              {locale === "vi" ? "Hỗ trợ phím mũi tên trái/phải khi focus." : "Supports Left/Right arrow keys when focused."}
            </p>
          </div>
        }
      />
    ),
  },
  {
    slug: "scroll-area",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "ScrollArea",
    titleVi: "ScrollArea (Vùng Cuộn Giấy)",
    description: "Sketchbook scroll container with subtle hand-inked scrollbar styling.",
    descriptionVi: "Khung cuộn giấy gọn gàng cho danh sách dài.",
    code: `<ScrollArea maxHeight={140}>...</ScrollArea>`,
    render: () => (
      <ScrollArea maxHeight={135}>
        <ul className="space-y-1.5 text-xs">
          {[
            "01. Giấy Điệp (Scallop-shell Dó paper)",
            "02. Đỏ Sỏi Son Thiên Thai (Vermilion)",
            "03. Vàng Hoa Hoè (Pagoda-tree ochre)",
            "04. Xanh Lá Chàm (Indigo leaf extract)",
            "05. Đen Than Lá Tre (Bamboo ash charcoal)",
            "06. Lục Rỉ Đồng (Copper verdigris)",
          ].map((line) => (
            <li key={line} className="border-b border-dashed border-[var(--ink-border-subtle)] pb-1">
              {line}
            </li>
          ))}
        </ul>
      </ScrollArea>
    ),
  },
  {
    slug: "separator",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Separator",
    titleVi: "Separator (Đường Kẻ Phân Cách)",
    description: "Hand-drawn SVG line separator with optional centered handwritten label.",
    descriptionVi: "Đường kẻ SVG vẽ tay kèm nhãn chữ tay ở giữa.",
    code: `<Separator label="Chapter II" />`,
    render: (locale) => (
      <div className="space-y-3 py-2">
        <Separator />
        <Separator label={locale === "vi" ? "Chương II · Sắc Màu" : "Chapter II · Pigments"} />
      </div>
    ),
  },
  {
    slug: "table",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Table",
    titleVi: "Table (Bảng Sổ Cái Kẻ Tay)",
    description: "Hand-ruled sketchbook ledger table foundation powering DataTable.",
    descriptionVi: "Bảng dữ liệu kẻ nét tay cơ bản làm nền cho DataTable.",
    code: `<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>`,
    render: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Medium</TableHead>
            <TableHead>Paper</TableHead>
            <TableHead>Accent</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Fountain Ink</TableCell>
            <TableCell>Cotton Cream</TableCell>
            <TableCell><Badge variant="accent">#B9382C</Badge></TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Đông Hồ</TableCell>
            <TableCell>Giấy Điệp</TableCell>
            <TableCell><Badge variant="seal">#C03221</Badge></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    slug: "layout-primitives",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Layout & Marker Primitives",
    titleVi: "AspectRatio, PaperDivider & InkMarker",
    description: "AspectRatio frame, ornamental hand-drawn PaperDivider, and circled/boxed InkMarker.",
    descriptionVi: "Khung tỉ lệ AspectRatio, đường phân mục hoa văn và đánh dấu khoanh tròn mực đỏ.",
    code: `<PaperDivider ornament="lotus" />\n<InkMarker variant="circle">Đông Hồ</InkMarker>`,
    render: (locale) => (
      <div className="space-y-3">
        <PaperDivider ornament="lotus" />
        <p className="text-sm leading-relaxed">
          {locale === "vi" ? "Nhấn mạnh bằng " : "Highlight with "}
          <InkMarker variant="circle">{locale === "vi" ? "khoanh mực đỏ" : "hand circle"}</InkMarker>,{" "}
          <InkMarker variant="box" tone="secondary">{locale === "vi" ? "đóng khung" : "ink box"}</InkMarker>, or{" "}
          <InkMarker variant="strike" tone="accent">{locale === "vi" ? "gạch bỏ" : "sketch strike"}</InkMarker>.
        </p>
        <AspectRatio ratio={16 / 5} className="ink-surface ink-wash flex items-center justify-center text-xs text-[var(--ink-muted)]">
          AspectRatio 16:5 · Organic Frame
        </AspectRatio>
      </div>
    ),
  },
  {
    slug: "kbd",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Kbd",
    titleVi: "Kbd (Phím Tắt)",
    description: "Hand-framed mechanical typewriter keycap indicator.",
    descriptionVi: "Phím tắt vẽ tay phong cách máy đánh chữ cổ điển.",
    code: `<Kbd>⌘</Kbd> + <Kbd>K</Kbd>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Kbd>⌘</Kbd><span>+</span><Kbd>K</Kbd>
        <span className="mx-2 text-[var(--ink-muted)]">·</span>
        <Kbd>Shift</Kbd><span>+</span><Kbd>Enter</Kbd>
      </div>
    ),
  },
  {
    slug: "avatar",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "Avatar",
    titleVi: "Avatar (Ảnh Đại Diện)",
    description: "Organic hand-framed Base UI avatar with initials fallback and live status dots.",
    descriptionVi: "Ảnh đại diện viền hữu cơ kèm chấm trạng thái hoạt động.",
    code: `<Avatar fallback="ĐH" status="online" size="lg" />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <Avatar fallback="ĐH" status="online" size="sm" />
        <Avatar fallback="MK" status="online" size="md" />
        <Avatar fallback="TT" status="busy" size="lg" />
        <Avatar fallback="AN" status="away" size="md" />
      </div>
    ),
  },
  {
    slug: "code-block",
    kind: "ui",
    category: "Layout",
    categoryVi: "Bố Cục & Điều Hướng",
    title: "CodeBlock",
    titleVi: "CodeBlock (Khối Mã Sổ Tay)",
    description: "Sketchbook code snippet viewer with filename tab and one-click copy.",
    descriptionVi: "Khối hiển thị mã nguồn có nhãn tệp và nút sao chép 1 chạm.",
    code: `<CodeBlock filename="App.tsx" code="<WoodblockSeal text='SEN' />" />`,
    render: () => (
      <CodeBlock
        filename="Atelier.tsx"
        code={`<SketchBox seed="hero" fillStyle="hachure">\n  <WoodblockSeal text={"ĐÔNG\\nHỒ"} />\n</SketchBox>`}
      />
    ),
  },
  {
    slug: "segmented-control",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "SegmentedControl",
    titleVi: "SegmentedControl (Thanh Chọn Trượt)",
    description: "GPU-transformed hand-drawn sliding segmented control with ResizeObserver font-load sync and full roving keyboard nav.",
    descriptionVi: "Thanh chọn phân đoạn có viên trượt GPU mượt mà, tự căn lại khi đổi font/ngôn ngữ và hỗ trợ điều hướng phím mũi tên.",
    code: `<SegmentedControl value={nib} onValueChange={setNib} options={[{ value: "fine", label: "Fine 0.3mm" }, { value: "brush", label: "Brush 1.0mm" }]} />`,
    render: (locale) => <SegmentedControlDemo vi={locale === "vi"} />,
  },
  {
    slug: "number-stepper",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "NumberStepper",
    titleVi: "NumberStepper (Nút Tăng Giảm Số)",
    description: "Unified tactile numeric stepper with tabular numerals, unit display, min/max clamping, and spinbutton keyboard shortcuts.",
    descriptionVi: "Bộ chỉnh số liền khối dùng tabular-nums, hỗ trợ đơn vị đo, khóa ngưỡng min/max và phím mũi tên / PageUp / Home / End.",
    code: `<NumberStepper value={nibSize} onValueChange={setNibSize} min={0.5} max={8} step={0.5} unit="mm" />`,
    render: (locale) => <NumberStepperDemo vi={locale === "vi"} />,
  },
  {
    slug: "status-dot",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "InkStatusDot",
    titleVi: "InkStatusDot (Giọt Mực Trạng Thái)",
    description: "Organic ink-drop status indicator across 5 semantic tones with reduced-motion-safe pulse.",
    descriptionVi: "Chấm trạng thái dáng giọt mực hữu cơ với 5 sắc thái ngữ nghĩa và vòng loang an toàn với reduced-motion.",
    code: `<InkStatusDot tone="success" pulse label="Live studio" />`,
    render: (locale) => {
      const vi = locale === "vi";
      return (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <InkStatusDot tone="success" pulse label={vi ? "Đang vẽ trực tiếp" : "Live studio"} />
          <InkStatusDot tone="warning" label={vi ? "Chờ hong khô" : "Drying"} />
          <InkStatusDot tone="danger" label={vi ? "Mực cạn" : "Low ink"} />
          <InkStatusDot tone="info" label={vi ? "Đã đồng bộ" : "Synced"} />
          <InkStatusDot tone="neutral" label={vi ? "Bản nháp" : "Draft"} />
        </div>
      );
    },
  },
  {
    slug: "copy-field",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "CopyField",
    titleVi: "CopyField (Ô Sao Chép 1 Chạm)",
    description: "Compact single-line copyable command/ID field with drawn checkmark feedback and polite aria-live announcements.",
    descriptionVi: "Ô sao chép lệnh cài đặt hoặc mã tác phẩm 1 dòng gọn gàng, kèm nét tick vẽ tay và thông báo aria-live.",
    code: `<CopyField prefix="$" value="npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json" />`,
    render: (locale) => {
      const vi = locale === "vi";
      return (
        <div className="space-y-2.5">
          <CopyField
            prefix="$"
            value="npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json"
            copyLabel={vi ? "Chép" : "Copy"}
            copiedLabel={vi ? "Đã chép" : "Copied"}
          />
          <CopyField
            label={vi ? "Mã tác phẩm" : "Artwork ID"}
            value="INK-DONGHO-2026"
            copyLabel={vi ? "Chép" : "Copy"}
            copiedLabel={vi ? "Đã chép" : "Copied"}
          />
        </div>
      );
    },
  },
  {
    slug: "inline-edit",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "InlineEdit",
    titleVi: "InlineEdit (Sửa Văn Bản Tại Chỗ)",
    description: "Click-to-edit inline sketchbook text with ruled underline, zero layout shift, Enter commit, and Escape cancel.",
    descriptionVi: "Sửa chữ trực tiếp trên mặt giấy với gạch chân nét đứt, không nhảy dòng, lưu bằng Enter và hủy bằng Escape.",
    code: `<InlineEdit label="Artwork title" value={title} onSave={setTitle} />`,
    render: (locale) => <InlineEditDemo vi={locale === "vi"} />,
  },
  {
    slug: "avatar-group",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "AvatarGroup",
    titleVi: "AvatarGroup (Nhóm Chân Dung Họa Sĩ)",
    description: "Overlapping hand-ringed artist avatars and mineral seal monograms with interactive tabular +N overflow counter.",
    descriptionVi: "Cụm ảnh đại diện xếp chồng kèm vòng cách nền và ô đếm tràn +N tương tác dùng tabular-nums.",
    code: `<AvatarGroup items={artists} max={4} />`,
    render: (locale) => <AvatarGroupDemo vi={locale === "vi"} />,
  },
  {
    slug: "rating",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "BrushRating",
    titleVi: "BrushRating (Đánh Giá Nét Bút)",
    description: "Accessible 1-5 hand-drawn rating with star, vermilion seal, and lotus shapes plus keyboard arrow navigation.",
    descriptionVi: "Đánh giá 1–5 với 3 dáng vẽ tay (Sao, Triện son, Hoa sen), nhãn số tabular-nums và điều hướng phím mũi tên.",
    code: `<BrushRating value={4} shape="seal" onValueChange={setRating} />`,
    render: (locale) => <BrushRatingDemo vi={locale === "vi"} />,
  },
  {
    slug: "sparkline",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "SketchSparkline",
    titleVi: "SketchSparkline (Biểu Đồ Đường Vẽ Tay)",
    description: "Zero-dependency deterministic bowed SVG sparkline with subtle wash fill and interactive pointer/keyboard readout.",
    descriptionVi: "Biểu đồ đường mini vẽ tay 0 dependency ngoài, có nền loang nhẹ và đọc số tabular-nums khi hover hoặc dùng phím.",
    code: `<SketchSparkline data={[24, 38, 53, 79, 114]} tone="seal" />`,
    render: (locale) => {
      const vi = locale === "vi";
      return (
        <div className="flex flex-wrap items-start gap-6">
          <SketchSparkline
            data={[24, 38, 53, 79, 96, 102, 114]}
            tone="accent"
            seed="spark-registry"
            width={156}
            height={44}
            aria-label={vi ? "Mục registry" : "Registry items"}
          />
          <SketchSparkline
            data={[18, 22, 15, 29, 34, 28, 41]}
            tone="seal"
            seed="spark-seals"
            width={156}
            height={44}
            formatValue={(v) => `${v}ms`}
            aria-label={vi ? "Thời gian vẽ" : "Draw latency"}
          />
        </div>
      );
    },
  },
  {
    slug: "meter",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "PigmentMeter",
    titleVi: "PigmentMeter (Đồng Hồ Sắc Tố)",
    description: "Accessible role='meter' bar with low/optimum/high threshold ticks, text status label, hatch/wash fill, and tabular readout.",
    descriptionVi: "Thanh đo mức dung lượng role='meter' có vạch 3 ngưỡng an toàn/chú ý/giới hạn, nhãn chữ rõ ràng và nền gạch chéo/loang.",
    code: `<PigmentMeter value={78} label="Sumi ink reservoir" fillStyle="hatch" />`,
    render: (locale) => <PigmentMeterDemo vi={locale === "vi"} />,
  },
  {
    slug: "hold-to-confirm",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "SealHoldConfirm",
    titleVi: "SealHoldConfirm (Giữ Để Đóng Triện)",
    description: "Vermilion seal press-and-hold confirmation with linear GPU wash, early-release snapback, and 2-tap keyboard fallback.",
    descriptionVi: "Nút xác nhận hành động quan trọng kiểu đóng ấn son: giữ tuyến tính, nhả sớm rút về ngay và hỗ trợ bấm 2 lần bằng bàn phím.",
    code: `<SealHoldConfirm label="Hold to Seal" onConfirm={() => publish()} />`,
    render: (locale) => {
      const vi = locale === "vi";
      return (
        <div className="flex flex-wrap items-center gap-3">
          <SealHoldConfirm
            tone="seal"
            label={vi ? "Giữ để đóng triện" : "Hold to Seal"}
            holdingLabel={vi ? "Tiếp tục giữ..." : "Keep holding..."}
            confirmedLabel={vi ? "Đã đóng ấn!" : "Sealed!"}
            keyboardFallbackLabel={vi ? "Nhấn lần nữa để xác nhận" : "Press again to confirm"}
          />
          <SealHoldConfirm
            tone="danger"
            label={vi ? "Giữ để xóa nháp" : "Hold to Delete"}
            holdingLabel={vi ? "Đang xóa..." : "Removing..."}
            confirmedLabel={vi ? "Đã xóa!" : "Deleted!"}
            keyboardFallbackLabel={vi ? "Nhấn lần nữa để xóa" : "Press again to delete"}
          />
        </div>
      );
    },
  },
  {
    slug: "color-swatch-picker",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "PigmentSwatchPicker",
    titleVi: "PigmentSwatchPicker (Chọn Sắc Tố Khoáng)",
    description: "Compact accessible mineral pigment picker with hand-dabbed shapes, automatic contrast checkmarks, and arrow-key navigation.",
    descriptionVi: "Bộ chọn màu sắc tố khoáng Đông Hồ gọn nhẹ, tự đổi màu dấu tick theo độ sáng nền và hỗ trợ điều hướng phím mũi tên.",
    code: `<PigmentSwatchPicker value={color} onValueChange={setColor} />`,
    render: (locale) => <PigmentSwatchPickerDemo vi={locale === "vi"} />,
  },
  {
    slug: "empty-state",
    kind: "ui",
    category: "Micro-Controls",
    categoryVi: "Điều Khiển Tinh Gọn",
    title: "EmptyState",
    titleVi: "EmptyState (Trang Giấy Trống)",
    description: "Quiet hand-drawn blank sheet empty state with role='status', organic nib illustration, and primary/secondary actions.",
    descriptionVi: "Trạng thái rỗng như tờ giấy dó còn trắng, gắn role='status', tranh minh họa ngòi bút tối giản và cụm nút hành động.",
    code: `<EmptyState title="A fresh sheet of paper" description="Create your first sketch." action={<Button>New sketch</Button>} />`,
    render: (locale) => <EmptyStateInteractiveDemo vi={locale === "vi"} />,
  },
];

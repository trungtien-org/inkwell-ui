import * as React from "react";
import {
  Button,
  DownloadIcon,
  INKWELL_ROUGHNESS_LEVELS,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  Input,
  PaperTape,
  PigmentSwatchPicker,
  SegmentedControl,
  Slider,
  StickyNote,
  Textarea,
  WoodblockSeal,
  useInkwell,
  type InkwellMode,
  type InkwellRoughness,
  type InkwellTheme,
  type PigmentSwatchOption,
} from "inkwell-ui";
import type { Locale } from "../i18n";

type SpecimenPartId = "bloom" | "bud" | "leaf" | "dragonfly";

interface SpecimenPart {
  id: SpecimenPartId;
  num: string;
  xPct: number;
  yPct: number;
  labelEn: string;
  labelVi: string;
  latin: string;
  noteEn: string;
  noteVi: string;
  craftEn: string;
  craftVi: string;
  defaultNoteTitleEn: string;
  defaultNoteTitleVi: string;
  defaultNoteBodyEn: string;
  defaultNoteBodyVi: string;
}

const SPECIMEN_PARTS: SpecimenPart[] = [
  {
    id: "bloom",
    num: "1",
    xPct: 37,
    yPct: 33,
    labelEn: "Open Lotus Bloom",
    labelVi: "Hoa Sen Nở",
    latin: "Corolla · Nelumbo",
    noteEn:
      "Asymmetric cupped petals curl softly at the tips with tapered sumi contours, inner seedpod pockets, and translucent vermilion glaze.",
    noteVi:
      "Cánh sen nở tự nhiên hơi uốn lệch ở đầu cánh, đổi độ dày nét từ viền đậm xuống gân mảnh 0.7px, chấm loang đỏ son quanh gương sen.",
    craftEn: "Organic taper + pigment glaze",
    craftVi: "Nét đổi độ dày + mảng loang sắc tố",
    defaultNoteTitleEn: "Petal wash balance",
    defaultNoteTitleVi: "Cân sắc đầu cánh sen",
    defaultNoteBodyEn: "Dilute vermilion 1:3 near petal tips; leave unpainted paper light along the inner cup.",
    defaultNoteBodyVi: "Pha loãng đỏ son ở đầu cánh, giữ khoảng giấy điệp sáng dọc lòng cánh để tạo độ sâu.",
  },
  {
    id: "bud",
    num: "2",
    xPct: 68,
    yPct: 38,
    labelEn: "Pointed Bud",
    labelVi: "Nụ Sen Nghiêng",
    latin: "Alabastrum · 24°",
    noteEn:
      "Overlapping sepals tighten toward a pointed tip. Switch to Đông Hồ Woodblock to see the offset carved color-plate registration.",
    noteVi:
      "Đài nụ ôm khít hướng lên góc nghiêng. Đổi sang Khắc Gỗ Đông Hồ để thấy mảng màu in tách lớp đặc trưng của ván khắc.",
    craftEn: "Woodblock color-plate registration",
    craftVi: "Tách mảng khắc màu Đông Hồ",
    defaultNoteTitleEn: "Woodblock plate offset",
    defaultNoteTitleVi: "Lệch bản khắc màu nụ",
    defaultNoteBodyEn: "Offset the flat ochre & vermilion fill 2.5px from the black keyblock for authentic hand-rubbed print registration.",
    defaultNoteBodyVi: "Đặt mảng son và vàng hoa hòe lệch nhẹ 2.5px khỏi nét khắc đen để tái hiện vết in tay trên giấy điệp.",
  },
  {
    id: "leaf",
    num: "3",
    xPct: 26,
    yPct: 68,
    labelEn: "Leaf & Dew",
    labelVi: "Lá Sen & Sương",
    latin: "Folium · Peltate",
    noteEn:
      "Eleven forked radial veins fan out from the umbilical dimple across an undulating rim, holding three specular dewdrops.",
    noteVi:
      "Mười một gân lá chẻ nhánh tỏa từ rốn lá ra mép lượn sóng, giữ ba giọt sương trong vắt phản chiếu ánh sáng sớm.",
    craftEn: "Cross-hatch shade & cold-press wash",
    craftVi: "Gạch bóng mực & loang màu nước",
    defaultNoteTitleEn: "Leaf vein cadence",
    defaultNoteTitleVi: "Nhịp gân lá sen sớm",
    defaultNoteBodyEn: "Draw radial veins in a single outward sweep; pause before the folded edge so the underside reads lighter.",
    defaultNoteBodyVi: "Kéo gân chính từ rốn lá ra mép gợn sóng, dừng nhẹ trước phần mép lật để tách rõ mặt dưới.",
  },
  {
    id: "dragonfly",
    num: "4",
    xPct: 79,
    yPct: 20,
    labelEn: "Dragonfly",
    labelVi: "Chuồn Chuồn",
    latin: "Anisoptera · 0.4mm",
    noteEn:
      "Four translucent veined wings balanced above a six-segment abdomen — drawn at fine technical pen weight to contrast the bold stems.",
    noteVi:
      "Bốn cánh mỏng có gân chéo giữ thăng bằng trên thân sáu đốt mảnh — đi bằng ngòi 0.4mm đối lập với cuống sen đậm nét.",
    craftEn: "Fine 0.4mm detail & blueprint guides",
    craftVi: "Ngòi mảnh 0.4mm & đường dựng hình",
    defaultNoteTitleEn: "Wing translucency",
    defaultNoteTitleVi: "Độ trong cánh chuồn",
    defaultNoteBodyEn: "Keep wing membrane fill at 18% opacity with crisp venation so paper grain stays visible underneath.",
    defaultNoteBodyVi: "Giữ màng cánh trong suốt khoảng 18% để lộ thớ giấy bên dưới, chỉ nhấn đậm gân viền trước.",
  },
];

const FIELD_PIGMENTS: PigmentSwatchOption[] = [
  { value: "#c03221", label: "Son Thiên Thai", origin: "Đỏ sỏi son" },
  { value: "#1f565a", label: "Chàm Huế", origin: "Xanh lá chàm" },
  { value: "#c98b1e", label: "Vàng Hoa Hòe", origin: "Hoa hòe" },
  { value: "#c45667", label: "Hồng Cánh Sen", origin: "Cánh sen" },
  { value: "#2c2622", label: "Mực Tàu", origin: "Mực than tre" },
];

const MEDIUM_SHORT: Record<InkwellTheme, { en: string; vi: string }> = {
  ink: { en: "Ink", vi: "Mực" },
  draft: { en: "Draft", vi: "Phác thảo" },
  watercolor: { en: "Wash", vi: "Màu nước" },
  woodblock: { en: "Woodblock", vi: "Đông Hồ" },
  chalk: { en: "Chalk", vi: "Phấn" },
};

const ROUGHNESS_LABEL: Record<InkwellRoughness, { en: string; vi: string }> = {
  subtle: { en: "Fine", vi: "Mảnh" },
  hand: { en: "Hand", vi: "Vẽ tay" },
  expressive: { en: "Bold", vi: "Đậm nét" },
};

interface PartDraft {
  title: string;
  body: string;
  dirty: boolean;
}

type DraftMap = Record<SpecimenPartId, PartDraft>;

interface PinnedFieldNote {
  id: string;
  partId: SpecimenPartId;
  title: string;
  body: string;
  medium: InkwellTheme;
  pigmentName: string;
  pigmentHex: string;
  inkDepth: number;
  stamped: boolean;
  tone: "paper" | "butter" | "sage" | "coral";
  date: string;
}

interface FieldJournalSnapshot {
  theme: InkwellTheme;
  roughness: InkwellRoughness;
  pigmentHex: string;
  inkDepth: number;
  selectedPart: SpecimenPartId;
  pinnedNotes: PinnedFieldNote[];
}

function createDefaultDrafts(locale: Locale): DraftMap {
  const vi = locale === "vi";
  return {
    bloom: {
      title: vi ? SPECIMEN_PARTS[0].defaultNoteTitleVi : SPECIMEN_PARTS[0].defaultNoteTitleEn,
      body: vi ? SPECIMEN_PARTS[0].defaultNoteBodyVi : SPECIMEN_PARTS[0].defaultNoteBodyEn,
      dirty: false,
    },
    bud: {
      title: vi ? SPECIMEN_PARTS[1].defaultNoteTitleVi : SPECIMEN_PARTS[1].defaultNoteTitleEn,
      body: vi ? SPECIMEN_PARTS[1].defaultNoteBodyVi : SPECIMEN_PARTS[1].defaultNoteBodyEn,
      dirty: false,
    },
    leaf: {
      title: vi ? SPECIMEN_PARTS[2].defaultNoteTitleVi : SPECIMEN_PARTS[2].defaultNoteTitleEn,
      body: vi ? SPECIMEN_PARTS[2].defaultNoteBodyVi : SPECIMEN_PARTS[2].defaultNoteBodyEn,
      dirty: false,
    },
    dragonfly: {
      title: vi ? SPECIMEN_PARTS[3].defaultNoteTitleVi : SPECIMEN_PARTS[3].defaultNoteTitleEn,
      body: vi ? SPECIMEN_PARTS[3].defaultNoteBodyVi : SPECIMEN_PARTS[3].defaultNoteBodyEn,
      dirty: false,
    },
  };
}

function makeDefaultNotes(locale: Locale): PinnedFieldNote[] {
  return [
    {
      id: "seed-1",
      partId: "bloom",
      title: locale === "vi" ? "Quan sát cánh sen sớm" : "Morning petal wash study",
      body:
        locale === "vi"
          ? "Chấm đỏ son Thiên Thai ở đầu cánh, thả nhạt dần về gốc gương sen để lộ thớ giấy."
          : "Tap Thien Thai vermilion at the petal tips, bleeding gently toward the golden seedpod.",
      medium: "woodblock",
      pigmentName: "Son Thiên Thai",
      pigmentHex: "#c03221",
      inkDepth: 80,
      stamped: true,
      tone: "butter",
      date: "06:20",
    },
    {
      id: "seed-2",
      partId: "dragonfly",
      title: locale === "vi" ? "Gân cánh chuồn ngòi 0.4mm" : "0.4mm dragonfly wing venation",
      body:
        locale === "vi"
          ? "Đi nét thanh không đè nặng để bốn cánh giữ độ trong trên nền giấy lạnh."
          : "Keep wing veins whisper-light so all four membranes stay airy over cold-press grain.",
      medium: "ink",
      pigmentName: "Chàm Huế",
      pigmentHex: "#1f565a",
      inkDepth: 65,
      stamped: false,
      tone: "sage",
      date: "06:45",
    },
  ];
}

function getThemePalette(theme: InkwellTheme, mode: InkwellMode, accentHex: string) {
  const dark = mode === "dark";
  if (theme === "woodblock") {
    return {
      paper: dark ? "#1d140f" : "#f4e6c6",
      ink: dark ? "#f3d284" : "#1a1410",
      petalFill: dark ? "#d94d3a" : "#cf412e",
      petalInner: dark ? "#f0bc58" : "#f4d180",
      leafFill: dark ? "#2a6966" : "#27625c",
      leafUnder: dark ? "#43877b" : "#7ba68c",
      stemFill: dark ? "#3f7a68" : "#29594b",
      accent: accentHex,
      washOpacity: dark ? 0.42 : 0.88,
      woodblockOffset: true,
      showDraftGuides: false,
      showWatercolorFilter: false,
      showHatch: false,
      chalkDash: false,
      strokeMain: 2.6,
      strokeFine: 1.15,
    };
  }
  if (theme === "draft") {
    return {
      paper: dark ? "#102036" : "#f4f9ff",
      ink: dark ? "#8dd0ff" : "#1b4a82",
      petalFill: dark ? "rgba(92,182,247,0.16)" : "rgba(29,78,137,0.11)",
      petalInner: dark ? "rgba(242,150,100,0.22)" : "rgba(194,87,42,0.14)",
      leafFill: dark ? "rgba(92,182,247,0.14)" : "rgba(29,78,137,0.09)",
      leafUnder: dark ? "rgba(120,196,250,0.22)" : "rgba(29,78,137,0.16)",
      stemFill: dark ? "#78c4fa" : "#1d4e89",
      accent: dark ? "#f29664" : "#c2572a",
      washOpacity: 0.58,
      woodblockOffset: false,
      showDraftGuides: true,
      showWatercolorFilter: false,
      showHatch: false,
      chalkDash: false,
      strokeMain: 1.65,
      strokeFine: 0.85,
    };
  }
  if (theme === "watercolor") {
    return {
      paper: dark ? "#182130" : "#fcf7ee",
      ink: dark ? "#d8e3ec" : "#3a312b",
      petalFill: dark ? "#e57f73" : accentHex,
      petalInner: dark ? "#f4c974" : "#f2be5c",
      leafFill: dark ? "#4aa8a3" : "#368a87",
      leafUnder: dark ? "#79c2a2" : "#7cb89a",
      stemFill: dark ? "#5ca89a" : "#3e786d",
      accent: accentHex,
      washOpacity: dark ? 0.52 : 0.46,
      woodblockOffset: false,
      showDraftGuides: false,
      showWatercolorFilter: true,
      showHatch: false,
      chalkDash: false,
      strokeMain: 1.4,
      strokeFine: 0.75,
    };
  }
  if (theme === "chalk") {
    return {
      paper: dark ? "#172b22" : "#f5f1e7",
      ink: dark ? "#f7f4e8" : "#212e29",
      petalFill: dark ? "#ffa8a8" : "#b84a39",
      petalInner: dark ? "#ffe07d" : "#c9922c",
      leafFill: dark ? "#8fd9ae" : "#1e635d",
      leafUnder: dark ? "#b9e8cb" : "#568a7f",
      stemFill: dark ? "#a8e0bc" : "#1f5a54",
      accent: dark ? "#ffe07d" : accentHex,
      washOpacity: dark ? 0.28 : 0.22,
      woodblockOffset: false,
      showDraftGuides: false,
      showWatercolorFilter: false,
      showHatch: true,
      chalkDash: true,
      strokeMain: 2.1,
      strokeFine: 1.05,
    };
  }
  return {
    paper: dark ? "#181614" : "#fdfaf2",
    ink: dark ? "#efe9dc" : "#191512",
    petalFill: accentHex,
    petalInner: dark ? "#d8b468" : "#d6a43e",
    leafFill: dark ? "#3f6e60" : "#2d594c",
    leafUnder: dark ? "#5a8a78" : "#688c7b",
    stemFill: dark ? "#d6cec0" : "#24201c",
    accent: accentHex,
    washOpacity: dark ? 0.24 : 0.2,
    woodblockOffset: false,
    showDraftGuides: false,
    showWatercolorFilter: false,
    showHatch: true,
    chalkDash: false,
    strokeMain: 2.2,
    strokeFine: 0.9,
  };
}

const VISIBLE_NOTES_LIMIT = 6;

export function FieldSketchbookSpread({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const { theme, setTheme, mode, roughness, setRoughness, playSound } = useInkwell();
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [selectedPart, setSelectedPart] = React.useState<SpecimenPartId>("bloom");
  const [pigmentHex, setPigmentHex] = React.useState<string>(FIELD_PIGMENTS[0].value);
  const [inkDepth, setInkDepth] = React.useState<number>(80);
  const [includeSeal, setIncludeSeal] = React.useState<boolean>(true);
  const [drafts, setDrafts] = React.useState<DraftMap>(() => createDefaultDrafts(locale));
  const [pinnedNotes, setPinnedNotes] = React.useState<PinnedFieldNote[]>(() =>
    makeDefaultNotes(locale),
  );
  const [showAllNotes, setShowAllNotes] = React.useState<boolean>(false);
  const [history, setHistory] = React.useState<FieldJournalSnapshot[]>([]);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [exportStatus, setExportStatus] = React.useState<{ ok: boolean; text: string } | null>(null);

  // Translate ONLY untouched (dirty === false) drafts when switching locale — NEVER overwrite user edits!
  React.useEffect(() => {
    const freshDefaults = createDefaultDrafts(locale);
    setDrafts((prev) => ({
      bloom: prev.bloom.dirty ? prev.bloom : freshDefaults.bloom,
      bud: prev.bud.dirty ? prev.bud : freshDefaults.bud,
      leaf: prev.leaf.dirty ? prev.leaf : freshDefaults.leaf,
      dragonfly: prev.dragonfly.dirty ? prev.dragonfly : freshDefaults.dragonfly,
    }));
  }, [locale]);

  const currentDraft = drafts[selectedPart];

  const pushSnapshot = React.useCallback(() => {
    setHistory((prev) => [
      ...prev.slice(-19),
      { theme, roughness, pigmentHex, inkDepth, selectedPart, pinnedNotes },
    ]);
  }, [theme, roughness, pigmentHex, inkDepth, selectedPart, pinnedNotes]);

  const activePart = SPECIMEN_PARTS.find((p) => p.id === selectedPart) ?? SPECIMEN_PARTS[0];
  const activePigment = FIELD_PIGMENTS.find((p) => p.value === pigmentHex) ?? FIELD_PIGMENTS[0];
  const pal = getThemePalette(theme, mode, pigmentHex);

  // Real inkDepth (25%..100%) drives actual SVG stroke weight, ink opacity, and pigment wash saturation!
  const depthFactor = inkDepth / 100;
  const strokeBoost =
    (roughness === "subtle" ? 0.82 : roughness === "expressive" ? 1.24 : 1) *
    (0.72 + depthFactor * 0.42);
  const swMain = Number((pal.strokeMain * strokeBoost).toFixed(2));
  const swFine = Number((pal.strokeFine * strokeBoost).toFixed(2));
  const effectiveWashOpacity = Number(Math.min(0.98, pal.washOpacity * (0.38 + depthFactor * 0.78)).toFixed(2));
  const inkStrokeOpacity = Number((0.48 + depthFactor * 0.52).toFixed(2));
  const dashAttr = pal.chalkDash ? "6 3" : undefined;

  const selectPart = (part: SpecimenPart) => {
    setSelectedPart(part.id);
    setFormError(null);
    playSound("page");
  };

  const updateCurrentDraft = (patch: Partial<Pick<PartDraft, "title" | "body">>) => {
    setDrafts((prev) => ({
      ...prev,
      [selectedPart]: {
        ...prev[selectedPart],
        ...patch,
        dirty: true,
      },
    }));
    if (formError) setFormError(null);
  };

  const handleThemeChange = (next: InkwellTheme) => {
    if (next === theme) return;
    pushSnapshot();
    setTheme(next);
    setExportStatus(null);
    playSound("toggle");
  };

  const handleRoughnessChange = (next: InkwellRoughness) => {
    if (next === roughness) return;
    pushSnapshot();
    setRoughness(next);
    setExportStatus(null);
    playSound("toggle");
  };

  const handlePigmentChange = (val: string) => {
    if (val === pigmentHex) return;
    pushSnapshot();
    setPigmentHex(val);
    setExportStatus(null);
    playSound("toggle");
  };

  const handleInkDepthChange = (val: number | readonly number[]) => {
    const next = Array.isArray(val) ? val[0] : (val as number);
    if (next === inkDepth) return;
    pushSnapshot();
    setInkDepth(next);
    setExportStatus(null);
  };

  const handlePinNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = currentDraft.title.trim();
    const cleanBody = currentDraft.body.trim();
    if (cleanTitle.length < 2) {
      setFormError(
        vi
          ? "Vui lòng nhập tiêu đề ghi chú tối thiểu 2 ký tự trước khi dán vào sổ."
          : "Please enter a field note title (at least 2 characters) before pinning.",
      );
      return;
    }
    if (cleanBody.length < 5) {
      setFormError(
        vi
          ? "Vui lòng nhập nội dung quan sát tối thiểu 5 ký tự để thẻ ghi chú có ngữ cảnh."
          : "Please enter an observation note (at least 5 characters) before pinning.",
      );
      return;
    }

    setFormError(null);
    pushSnapshot();

    const tones: PinnedFieldNote["tone"][] = ["paper", "butter", "sage", "coral"];
    const nextTone = tones[pinnedNotes.length % tones.length];
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    const next: PinnedFieldNote = {
      id: `note-${Date.now()}-${pinnedNotes.length}`,
      partId: selectedPart,
      title: cleanTitle,
      body: cleanBody,
      medium: theme,
      pigmentName: activePigment.label,
      pigmentHex: activePigment.value,
      inkDepth,
      stamped: includeSeal,
      tone: nextTone,
      date: `${hh}:${mm}`,
    };

    // Never drop older notes silently: keep full list and paginate display cleanly
    setPinnedNotes((prev) => [next, ...prev]);
    playSound("stamp");
  };

  const removeNote = (id: string) => {
    pushSnapshot();
    setPinnedNotes((prev) => prev.filter((n) => n.id !== id));
    playSound("toggle");
  };

  const handleUndo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((prev) => prev.slice(0, -1));
    setTheme(last.theme);
    setRoughness(last.roughness);
    setPigmentHex(last.pigmentHex);
    setInkDepth(last.inkDepth);
    setSelectedPart(last.selectedPart);
    setPinnedNotes(last.pinnedNotes);
    setFormError(null);
    setExportStatus(null);
    playSound("toggle");
  };

  const handleReset = () => {
    setHistory([]);
    setRoughness("hand");
    setPigmentHex(FIELD_PIGMENTS[0].value);
    setInkDepth(80);
    setSelectedPart("bloom");
    setDrafts(createDefaultDrafts(locale));
    setIncludeSeal(true);
    setPinnedNotes(makeDefaultNotes(locale));
    setShowAllNotes(false);
    setFormError(null);
    setExportStatus(null);
    playSound("page");
  };

  const handleExportSvg = () => {
    try {
      const el = svgRef.current;
      if (!el) throw new Error("SVG node missing");
      const clone = el.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
      const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
      const filename = `inkwell-lotus-${theme}-${roughness}-${inkDepth}.svg`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const kb = (blob.size / 1024).toFixed(1);
      setExportStatus({
        ok: true,
        text: vi ? `Đã xuất ${filename} (${kb} KB)` : `Exported ${filename} (${kb} KB)`,
      });
      playSound("success");
    } catch {
      setExportStatus({
        ok: false,
        text: vi ? "Không thể xuất SVG trên trình duyệt này." : "Failed to serialize SVG in this browser.",
      });
    }
  };

  const visibleNotes = showAllNotes ? pinnedNotes : pinnedNotes.slice(0, VISIBLE_NOTES_LIMIT);
  const hiddenCount = Math.max(0, pinnedNotes.length - visibleNotes.length);

  return (
    <section
      aria-label={vi ? "Trang sổ ký họa thực địa tương tác" : "Interactive field sketchbook spread"}
      className="space-y-6"
    >
      {/* Main Open Sketchbook Spread: Left Botanical Plate + Right Field Controls */}
      <div className="sketchbook-spread grid grid-cols-1 overflow-hidden border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)] shadow-[0_14px_34px_-18px_var(--ink-shadow-color)] [border-radius:var(--ink-radius-md)] lg:grid-cols-12">
        {/* LEFT SHEET (7 cols): Detailed Interactive Lotus & Dragonfly Botanical Plate */}
        <div className="relative flex flex-col justify-between border-b border-dashed border-[var(--ink-border-subtle)] p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
          {/* Top Plate Caption Bar + Real SVG Export */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="ink-font-serif font-semibold text-[var(--ink-fg)]">
                {vi ? "Bản ký họa 04 · Sen Bách Diệp" : "Field Plate 04 · West Lake Lotus"}
              </span>
              <span className="hidden text-[var(--ink-muted)] sm:inline">·</span>
              <span className="ink-font-hand hidden text-sm text-[var(--ink-muted)] sm:inline">
                {vi ? INKWELL_THEME_META[theme].nameVi : INKWELL_THEME_META[theme].name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportSvg}
                className="inline-flex cursor-pointer items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/70 px-2 py-0.5 text-[11px] font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)] hover:text-[var(--ink-accent)]"
              >
                <DownloadIcon size={12} aria-hidden="true" />
                <span>{vi ? "Xuất SVG" : "Export SVG"}</span>
              </button>
            </div>
          </div>
          {exportStatus ? (
            <div
              role="status"
              className={`mb-2 px-2.5 py-1 text-[11px] font-medium [border-radius:var(--ink-radius-sm)] ${
                exportStatus.ok
                  ? "bg-[var(--ink-wash-b)] text-[var(--ink-fg)]"
                  : "bg-[var(--ink-wash-a)] text-[var(--ink-danger)]"
              }`}
            >
              {exportStatus.text}
            </div>
          ) : null}

          {/* Interactive Botanical SVG Stage */}
          <div
            className="relative overflow-hidden border border-[var(--ink-border-subtle)] [border-radius:var(--ink-radius-sm)]"
            style={{ backgroundColor: pal.paper }}
          >
            <PaperTape
              tone={theme === "woodblock" ? "ochre" : theme === "watercolor" ? "sage" : "cream"}
              angle={-4}
              className="absolute -top-1 left-6 z-10 opacity-85"
            />
            <PaperTape
              tone={theme === "woodblock" ? "vermilion" : "cream"}
              angle={5}
              className="absolute -top-1 right-6 z-10 opacity-85"
            />

            <svg
              ref={svgRef}
              data-ink-depth={String(inkDepth)}
              data-stroke-main={String(swMain)}
              data-wash-opacity={String(effectiveWashOpacity)}
              viewBox="0 0 640 420"
              role="img"
              aria-label={
                vi
                  ? "Minh họa cành sen với hoa nở, nụ sen, lá sen có giọt sương và chuồn chuồn nước thích ứng 5 chất liệu"
                  : "Original botanical field study of a lotus bloom, bud, veined leaf with dewdrops, and perched dragonfly adapting across 5 art mediums"
              }
              className="block h-auto w-full select-none"
            >
              <defs>
                <filter id="lotus-wc-bloom" x="-12%" y="-12%" width="124%" height="124%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" seed="7" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.2" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                <pattern id="lotus-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
                  <line x1="0" y1="0" x2="0" y2="7" stroke={pal.ink} strokeWidth="0.75" strokeOpacity={0.22 + depthFactor * 0.24} />
                </pattern>

                <pattern id="lotus-woodgrain" width="24" height="8" patternUnits="userSpaceOnUse">
                  <path d="M0 3 Q12 1.8 24 3.2" fill="none" stroke={pal.paper} strokeWidth="0.7" strokeOpacity="0.22" />
                </pattern>

                <radialGradient id="petal-wash-grad" cx="48%" cy="20%" r="74%">
                  <stop offset="0%" stopColor={pal.petalFill} stopOpacity={effectiveWashOpacity} />
                  <stop offset="68%" stopColor={pal.petalFill} stopOpacity={Number((effectiveWashOpacity * 0.44).toFixed(2))} />
                  <stop offset="100%" stopColor={pal.petalInner} stopOpacity="0.06" />
                </radialGradient>

                <radialGradient id="leaf-wash-grad" cx="42%" cy="46%" r="62%">
                  <stop offset="0%" stopColor={pal.leafFill} stopOpacity={Number((effectiveWashOpacity * 0.92).toFixed(2))} />
                  <stop offset="76%" stopColor={pal.leafFill} stopOpacity={Number((effectiveWashOpacity * 0.54).toFixed(2))} />
                  <stop offset="100%" stopColor={pal.leafUnder} stopOpacity={Number((effectiveWashOpacity * 0.24).toFixed(2))} />
                </radialGradient>

                <radialGradient id="pond-mist-grad" cx="52%" cy="84%" r="54%">
                  <stop offset="0%" stopColor={pal.leafFill} stopOpacity={mode === "dark" ? "0.18" : "0.12"} />
                  <stop offset="100%" stopColor={pal.leafFill} stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect x="0" y="0" width="640" height="420" fill={pal.paper} />
              <ellipse cx="320" cy="356" rx="260" ry="52" fill="url(#pond-mist-grad)" />

              {theme === "woodblock" ? (
                <g aria-hidden="true">
                  <rect x="14" y="14" width="612" height="392" fill="none" stroke={pal.ink} strokeWidth="2.4" strokeOpacity={inkStrokeOpacity} />
                  <rect x="21" y="21" width="598" height="378" fill="none" stroke={pal.accent} strokeWidth="1.2" strokeOpacity="0.72" />
                  <circle cx="98" cy="82" r="32" fill={pal.accent} fillOpacity={effectiveWashOpacity} />
                  <circle cx="95" cy="79" r="32" fill="url(#lotus-woodgrain)" />
                  <circle cx="95" cy="79" r="32" fill="none" stroke={pal.ink} strokeWidth="2.2" strokeOpacity={inkStrokeOpacity} />
                </g>
              ) : null}

              {pal.showDraftGuides ? (
                <g aria-hidden="true" stroke={pal.ink} strokeOpacity="0.24" fill="none">
                  {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                    <line key={`gx-${x}`} x1={x} y1="16" x2={x} y2="404" strokeWidth="0.6" strokeDasharray="3 5" />
                  ))}
                  {[70, 140, 210, 280, 350].map((y) => (
                    <line key={`gy-${y}`} x1="16" y1={y} x2="624" y2={y} strokeWidth="0.6" strokeDasharray="3 5" />
                  ))}
                  <circle cx="238" cy="144" r="78" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.48" />
                  <circle cx="436" cy="162" r="38" strokeWidth="0.9" strokeDasharray="3 4" strokeOpacity="0.45" />
                  <line x1="238" y1="54" x2="238" y2="238" strokeWidth="0.8" strokeOpacity="0.38" />
                  <line x1="148" y1="144" x2="328" y2="144" strokeWidth="0.8" strokeOpacity="0.38" />
                  <text x="322" y="82" fill={pal.ink} fontSize="10" fontFamily="var(--ink-font-mono)" fillOpacity="0.72">
                    R 78 · 68°
                  </text>
                  <text x="480" y="138" fill={pal.accent} fontSize="10" fontFamily="var(--ink-font-mono)" fillOpacity="0.82">
                    24° AXIS
                  </text>
                </g>
              ) : null}

              {pal.showWatercolorFilter ? (
                <g aria-hidden="true" filter="url(#lotus-wc-bloom)">
                  <ellipse cx="242" cy="138" rx="88" ry="56" fill={pal.petalFill} fillOpacity={Number((0.08 + depthFactor * 0.14).toFixed(2))} />
                  <ellipse cx="176" cy="284" rx="108" ry="50" fill={pal.leafFill} fillOpacity={Number((0.08 + depthFactor * 0.14).toFixed(2))} />
                  <ellipse cx="444" cy="164" rx="50" ry="38" fill={pal.petalFill} fillOpacity={Number((0.07 + depthFactor * 0.12).toFixed(2))} />
                </g>
              ) : null}

              {/* WATERLINE & RIPPLES */}
              <g stroke={pal.ink} strokeOpacity={Number((inkStrokeOpacity * 0.58).toFixed(2))} strokeLinecap="round" fill="none">
                <path d="M56 362 C112 355, 168 369, 242 362" strokeWidth={swFine * 1.15} />
                <path d="M276 366 C340 359, 412 371, 496 363" strokeWidth={swFine * 1.05} />
                <path d="M128 378 C194 373, 258 383, 336 376" strokeWidth={swFine * 0.85} />
                <path d="M402 380 C454 376, 514 382, 568 376" strokeWidth={swFine * 0.8} />
                <ellipse cx="196" cy="368" rx="34" ry="5" strokeWidth={swFine * 0.75} strokeDasharray="12 6" />
                <ellipse cx="412" cy="366" rx="28" ry="4.5" strokeWidth={swFine * 0.75} strokeDasharray="10 5" />
              </g>

              {/* CURVED TAPERED STEMS */}
              <g strokeOpacity={inkStrokeOpacity}>
                <path
                  d="M274 370 C268 310, 250 256, 238 202"
                  fill="none"
                  stroke={pal.stemFill}
                  strokeWidth={swMain * 2.1}
                  strokeLinecap="round"
                  strokeOpacity={theme === "woodblock" ? effectiveWashOpacity : 0.28}
                  transform={pal.woodblockOffset ? "translate(2.5, 1.5)" : undefined}
                />
                <path
                  d="M274 370 C268 310, 250 256, 238 202"
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={swMain * 1.4}
                  strokeLinecap="round"
                  strokeDasharray={dashAttr}
                />
                <path
                  d="M262 322 l-4 -2 M254 282 l4 -2 M246 244 l-3.5 -2"
                  stroke={pal.ink}
                  strokeWidth={swFine}
                  strokeLinecap="round"
                />

                <path
                  d="M204 372 C194 334, 182 308, 174 288"
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={swMain * 1.15}
                  strokeLinecap="round"
                  strokeDasharray={dashAttr}
                />

                <path
                  d="M362 370 C376 306, 396 244, 424 196"
                  fill="none"
                  stroke={pal.stemFill}
                  strokeWidth={swMain * 1.65}
                  strokeLinecap="round"
                  strokeOpacity={theme === "woodblock" ? effectiveWashOpacity : 0.26}
                  transform={pal.woodblockOffset ? "translate(2.5, 1.5)" : undefined}
                />
                <path
                  d="M362 370 C376 306, 396 244, 424 196"
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={swMain * 1.1}
                  strokeLinecap="round"
                  strokeDasharray={dashAttr}
                />
              </g>

              {/* SPECIMEN 3: BROAD UNDULATING LOTUS LEAF & DEWDROPS */}
              <g opacity={selectedPart === "leaf" ? 1 : 0.94} style={{ transition: "opacity 160ms ease" }}>
                <path
                  d="M64 286 C62 248, 108 226, 168 231 C222 236, 276 254, 286 282 C294 306, 254 326, 198 328 C142 330, 84 318, 64 286 Z"
                  fill={pal.woodblockOffset ? pal.leafFill : "url(#leaf-wash-grad)"}
                  fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 1}
                  transform={pal.woodblockOffset ? "translate(3.5, 3)" : undefined}
                  filter={pal.showWatercolorFilter ? "url(#lotus-wc-bloom)" : undefined}
                />
                {pal.woodblockOffset ? (
                  <path
                    d="M64 286 C62 248, 108 226, 168 231 C222 236, 276 254, 286 282 C294 306, 254 326, 198 328 C142 330, 84 318, 64 286 Z"
                    fill="url(#lotus-woodgrain)"
                    transform="translate(3.5, 3)"
                  />
                ) : null}
                <path
                  d="M236 254 C264 260, 290 272, 286 288 C280 302, 256 300, 232 288 C236 276, 240 264, 236 254 Z"
                  fill={pal.leafUnder}
                  fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.42}
                />
                {pal.showHatch ? (
                  <path
                    d="M84 294 C118 318, 186 326, 244 312 C214 296, 152 292, 84 294 Z"
                    fill="url(#lotus-hatch)"
                  />
                ) : null}
                <path
                  d="M64 286 C60 264, 78 245, 102 238 C126 231, 146 229, 170 231 C198 234, 224 242, 246 252 C270 262, 292 273, 286 288 C280 304, 254 320, 214 326 C176 332, 134 326, 100 314 C78 306, 66 296, 64 286 Z"
                  fill="none"
                  stroke={pal.ink}
                  strokeOpacity={inkStrokeOpacity}
                  strokeWidth={selectedPart === "leaf" ? swMain * 1.25 : swMain}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dashAttr}
                />
                <path
                  d="M236 254 C242 268, 238 282, 230 292"
                  fill="none"
                  stroke={pal.ink}
                  strokeOpacity={inkStrokeOpacity}
                  strokeWidth={swFine * 1.2}
                  strokeLinecap="round"
                />
                <ellipse cx="172" cy="278" rx="7" ry="4" fill={pal.paper} fillOpacity="0.65" stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine} />
                <g stroke={pal.ink} strokeWidth={swFine * 0.95} strokeOpacity={Number((inkStrokeOpacity * 0.72).toFixed(2))} fill="none" strokeLinecap="round">
                  <path d="M168 276 C142 268, 110 266, 78 276" />
                  <path d="M169 274 C146 258, 122 248, 96 248" />
                  <path d="M172 274 C166 256, 158 244, 146 236" />
                  <path d="M176 274 C186 256, 198 246, 212 242" />
                  <path d="M179 277 C202 270, 222 268, 236 270" />
                  <path d="M178 281 C204 288, 228 298, 250 308" />
                  <path d="M173 282 C178 298, 186 312, 196 322" />
                  <path d="M169 282 C154 298, 140 310, 124 318" />
                  <path d="M166 280 C138 288, 112 296, 88 302" />
                </g>
                <g>
                  <ellipse cx="136" cy="264" rx="7.5" ry="5" fill={pal.paper} fillOpacity="0.88" stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine} />
                  <circle cx="133.5" cy="262.5" r="1.6" fill={pal.accent} fillOpacity="0.8" />
                  <ellipse cx="198" cy="295" rx="5.5" ry="3.8" fill={pal.paper} fillOpacity="0.86" stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine * 0.9} />
                  <ellipse cx="152" cy="292" rx="3.8" ry="2.6" fill={pal.paper} fillOpacity="0.82" stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine * 0.85} />
                </g>
              </g>

              {/* SPECIMEN 1: ORGANIC ASYMMETRIC OPEN BLOOMING LOTUS */}
              <g opacity={selectedPart === "bloom" ? 1 : 0.95} style={{ transition: "opacity 160ms ease" }}>
                <g
                  transform={pal.woodblockOffset ? "translate(3, 2.5)" : undefined}
                  filter={pal.showWatercolorFilter ? "url(#lotus-wc-bloom)" : undefined}
                >
                  {/* Sweeping left outer petal (slightly drooping gracefully) */}
                  <path
                    d="M236 196 C192 186, 152 158, 144 122 C178 122, 208 144, 231 174 Z"
                    fill={pal.woodblockOffset ? pal.petalFill : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? Number((effectiveWashOpacity * 0.84).toFixed(2)) : 0.88}
                  />
                  {/* Sweeping right outer petal (lifted slightly higher than left) */}
                  <path
                    d="M242 195 C284 180, 322 146, 330 108 C294 114, 266 138, 246 173 Z"
                    fill={pal.woodblockOffset ? pal.petalFill : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? Number((effectiveWashOpacity * 0.84).toFixed(2)) : 0.88}
                  />
                  {/* Asymmetric mid-left curled petal */}
                  <path
                    d="M235 198 C192 172, 174 120, 192 78 C222 100, 238 142, 237 188 Z"
                    fill={pal.woodblockOffset ? pal.petalFill : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.95}
                  />
                  {/* Asymmetric mid-right leaning petal */}
                  <path
                    d="M243 197 C286 174, 304 128, 286 86 C256 108, 241 146, 241 188 Z"
                    fill={pal.woodblockOffset ? pal.petalFill : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.95}
                  />
                  {/* Tall center crown petal curving subtly rightward */}
                  <path
                    d="M239 194 C214 152, 217 100, 244 62 C266 102, 262 152, 239 194 Z"
                    fill={pal.woodblockOffset ? pal.petalInner : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.95}
                  />
                  {/* Front cupped petals with organic turnover fold on left */}
                  <path
                    d="M237 202 C200 199, 170 179, 164 155 C192 158, 218 175, 237 196 Z"
                    fill={mode === "dark" && !pal.woodblockOffset ? pal.petalFill : pal.paper}
                    fillOpacity={pal.woodblockOffset ? 0.88 : mode === "dark" ? 0.3 : 0.74}
                  />
                  <path
                    d="M240 202 C278 196, 306 173, 312 148 C284 154, 258 173, 240 196 Z"
                    fill={mode === "dark" && !pal.woodblockOffset ? pal.petalFill : pal.paper}
                    fillOpacity={pal.woodblockOffset ? 0.88 : mode === "dark" ? 0.3 : 0.74}
                  />
                  {/* Sculpted lotus seedpod dome */}
                  <path
                    d="M219 156 C224 146, 254 146, 259 156 C255 166, 223 166, 219 156 Z"
                    fill={pal.petalInner}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.82}
                  />
                </g>

                {pal.showHatch ? (
                  <g fill="url(#lotus-hatch)">
                    <path d="M239 194 C224 174, 222 154, 239 144 C256 154, 254 174, 239 194 Z" />
                    <path d="M234 196 C206 184, 186 168, 180 152 C204 158, 222 173, 234 196 Z" />
                  </g>
                ) : null}

                {/* Organic asymmetric keyline contours */}
                <g
                  fill="none"
                  stroke={pal.ink}
                  strokeOpacity={inkStrokeOpacity}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dashAttr}
                >
                  <path d="M236 196 C192 186, 152 158, 144 122 C178 122, 208 144, 231 174" strokeWidth={swMain * 0.95} />
                  <path d="M242 195 C284 180, 322 146, 330 108 C294 114, 266 138, 246 173" strokeWidth={swMain * 0.95} />
                  <path d="M235 198 C192 172, 174 120, 192 78 C222 100, 238 142, 237 188" strokeWidth={swMain * 1.15} />
                  <path d="M243 197 C286 174, 304 128, 286 86 C256 108, 241 146, 241 188" strokeWidth={swMain * 1.15} />
                  <path d="M239 194 C214 152, 217 100, 244 62 C266 102, 262 152, 239 194 Z" strokeWidth={swMain * 1.25} />
                  <path d="M237 202 C200 199, 170 179, 164 155 C192 158, 218 175, 237 196" strokeWidth={swMain * 1.1} />
                  {/* Subtle curled lip fold on front-left petal */}
                  <path d="M164 155 C172 162, 184 166, 196 168" strokeWidth={swFine * 1.1} />
                  <path d="M240 202 C278 196, 306 173, 312 148 C284 154, 258 173, 240 196" strokeWidth={swMain * 1.1} />
                  <path d="M214 196 C225 175, 253 177, 264 195 C248 206, 230 206, 214 196 Z" strokeWidth={swMain * 1.05} />
                </g>

                {/* Fine botanical petal veins & seedpod dimples */}
                <g stroke={pal.ink} strokeWidth={swFine * 0.85} strokeOpacity={Number((inkStrokeOpacity * 0.56).toFixed(2))} fill="none" strokeLinecap="round">
                  <path d="M239 178 C236 144, 237 110, 243 76" />
                  <path d="M231 176 C210 146, 200 116, 196 90" />
                  <path d="M247 176 C267 148, 276 122, 281 98" />
                  <path d="M225 182 C196 168, 174 148, 158 130" />
                  <path d="M253 181 C280 164, 302 142, 317 120" />
                </g>
                <g fill={pal.accent} stroke={pal.ink} strokeWidth="0.65" strokeOpacity={inkStrokeOpacity}>
                  {[224, 231, 239, 247, 254].map((cx, i) => (
                    <circle key={`st-${cx}`} cx={cx} cy={155 + (i % 2 === 0 ? -2.5 : 2)} r="2.1" />
                  ))}
                </g>
              </g>

              {/* SPECIMEN 2: UNOPENED POINTED LOTUS BUD */}
              <g opacity={selectedPart === "bud" ? 1 : 0.94} style={{ transition: "opacity 160ms ease" }}>
                <g
                  transform={pal.woodblockOffset ? "translate(3, 2.5)" : undefined}
                  filter={pal.showWatercolorFilter ? "url(#lotus-wc-bloom)" : undefined}
                >
                  <path
                    d="M422 200 C406 174, 412 136, 444 114 C462 142, 462 176, 434 202 Z"
                    fill={pal.woodblockOffset ? pal.petalFill : "url(#petal-wash-grad)"}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.92}
                  />
                  <path
                    d="M416 196 C424 186, 440 188, 444 198 C436 206, 422 206, 416 196 Z"
                    fill={pal.leafFill}
                    fillOpacity={pal.woodblockOffset ? effectiveWashOpacity : 0.65}
                  />
                </g>
                <g fill="none" stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashAttr}>
                  <path d="M422 200 C406 174, 412 136, 444 114 C462 142, 462 176, 434 202 Z" strokeWidth={selectedPart === "bud" ? swMain * 1.25 : swMain * 1.1} />
                  <path d="M426 198 C422 170, 428 144, 443 118" strokeWidth={swFine * 1.15} />
                  <path d="M434 200 C444 176, 448 150, 444 122" strokeWidth={swFine * 1.05} />
                  <path d="M414 194 C422 184, 440 186, 446 196" strokeWidth={swMain * 0.95} />
                </g>
              </g>

              {/* SPECIMEN 4: PERCHED DRAGONFLY */}
              <g opacity={selectedPart === "dragonfly" ? 1 : 0.94} style={{ transition: "opacity 160ms ease" }}>
                <g fill={pal.paper} fillOpacity={mode === "dark" ? "0.22" : "0.68"} stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine * 1.15} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M498 86 C514 54, 558 38, 578 50 C570 68, 534 80, 502 88 Z" />
                  <path d="M500 90 C526 78, 566 74, 584 86 C572 98, 534 98, 502 92 Z" />
                  <path d="M490 82 C474 52, 446 42, 434 52 C442 68, 468 78, 488 86 Z" />
                  <path d="M492 88 C472 82, 452 84, 444 92 C456 98, 476 96, 492 92 Z" />
                </g>
                <g stroke={pal.ink} strokeWidth={swFine * 0.65} strokeOpacity={Number((inkStrokeOpacity * 0.58).toFixed(2))} fill="none">
                  <path d="M504 84 C528 66, 554 54, 572 52" />
                  <path d="M506 90 C534 84, 558 83, 578 86" />
                  <path d="M486 82 C466 66, 450 56, 438 54" />
                  <line x1="538" y1="54" x2="544" y2="66" />
                  <line x1="556" y1="49" x2="560" y2="59" />
                  <line x1="544" y1="81" x2="546" y2="93" />
                </g>
                <path
                  d="M482 88 L496 86 L504 92 L494 98 Z"
                  fill={pal.accent}
                  fillOpacity={effectiveWashOpacity}
                  stroke={pal.ink}
                  strokeOpacity={inkStrokeOpacity}
                  strokeWidth={swFine * 1.3}
                />
                <circle cx="480" cy="86" r="4.8" fill={pal.ink} fillOpacity={inkStrokeOpacity} />
                <circle cx="478" cy="84.5" r="1.4" fill={pal.paper} />
                <path
                  d="M502 94 C522 106, 544 122, 568 140"
                  fill="none"
                  stroke={pal.ink}
                  strokeOpacity={inkStrokeOpacity}
                  strokeWidth={swMain * 1.05}
                  strokeLinecap="round"
                />
                {[
                  [514, 102],
                  [526, 110],
                  [538, 118],
                  [550, 127],
                  [561, 135],
                ].map(([sx, sy]) => (
                  <circle key={`seg-${sx}`} cx={sx} cy={sy} r="1.4" fill={pal.accent} />
                ))}
                <g stroke={pal.ink} strokeOpacity={inkStrokeOpacity} strokeWidth={swFine * 0.9} fill="none" strokeLinecap="round">
                  <path d="M486 94 L476 108 L462 114" />
                  <path d="M492 96 L484 112 L472 118" />
                </g>
              </g>

              {/* Active Specimen Ring Highlight */}
              {(() => {
                const cx = (activePart.xPct / 100) * 640;
                const cy = (activePart.yPct / 100) * 420;
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="26"
                    fill={pal.accent}
                    fillOpacity="0.08"
                    stroke={pal.accent}
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                    opacity="0.82"
                  />
                );
              })()}

              {/* Signature Stamp inside plate corner */}
              <g transform="translate(566, 344)">
                <rect
                  x="0"
                  y="0"
                  width="46"
                  height="46"
                  rx="4"
                  fill={theme === "woodblock" ? pal.accent : "none"}
                  fillOpacity={theme === "woodblock" ? 0.9 : 0}
                  stroke={pal.accent}
                  strokeWidth="1.6"
                />
                <text
                  x="23"
                  y="20"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--ink-font-serif)"
                  fill={theme === "woodblock" ? "#fff7ea" : pal.accent}
                >
                  {vi ? "SEN" : "INK"}
                </text>
                <text
                  x="23"
                  y="35"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--ink-font-serif)"
                  fill={theme === "woodblock" ? "#fff7ea" : pal.accent}
                >
                  {vi ? "HỒ" : "04"}
                </text>
              </g>
            </svg>

            {/* Accessible Interactive Callout Pin Buttons (1–4) */}
            {SPECIMEN_PARTS.map((part) => {
              const active = part.id === selectedPart;
              return (
                <button
                  key={part.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${part.num}. ${vi ? part.labelVi : part.labelEn}`}
                  onClick={() => selectPart(part)}
                  style={{ position: "absolute", left: `${part.xPct}%`, top: `${part.yPct}%` }}
                  className={`z-20 -translate-x-1/2 -translate-y-1/2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-bold transition-transform duration-150 sm:h-7 sm:w-7 ${
                    active
                      ? "scale-110 border-[var(--ink-bg)] bg-[var(--ink-seal)] text-[var(--ink-seal-fg)] shadow-[0_3px_10px_rgba(0,0,0,0.32)]"
                      : "border-[var(--ink-border)] bg-[var(--ink-surface)]/95 text-[var(--ink-fg)] shadow-[0_2px_6px_rgba(0,0,0,0.18)] hover:scale-105 hover:border-[var(--ink-accent)]"
                  }`}
                >
                  <span className="ink-tabular">{part.num}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Callout Legend Strip + Selected Observation */}
          <div className="mt-3.5 space-y-2.5">
            <div
              className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
              role="group"
              aria-label={vi ? "Chọn chú thích hình vẽ" : "Select plate annotations"}
            >
              {SPECIMEN_PARTS.map((part) => {
                const active = part.id === selectedPart;
                const hasCustomDraft = drafts[part.id].dirty;
                return (
                  <button
                    key={part.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectPart(part)}
                    className={`ink-touch inline-flex min-w-0 cursor-pointer items-center justify-center gap-1 border px-2 py-1.5 text-[11px] font-medium transition-colors [border-radius:var(--ink-radius-sm)] ${
                      active
                        ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                        : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/65 text-[var(--ink-fg)] hover:border-[var(--ink-border)]"
                    }`}
                  >
                    <span className="ink-tabular shrink-0 font-bold">{part.num}</span>
                    <span className="truncate">{vi ? part.labelVi : part.labelEn}</span>
                    {hasCustomDraft ? (
                      <span
                        aria-hidden="true"
                        title={vi ? "Có bản nháp riêng" : "Has unsaved draft"}
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-seal)]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="ink-well border-l-2 border-l-[var(--ink-seal)] px-3.5 py-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                    {activePart.num}. {vi ? activePart.labelVi : activePart.labelEn}
                  </span>
                  <span className="ink-font-hand text-xs italic text-[var(--ink-muted)]">
                    {activePart.latin}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[var(--ink-accent)]">
                  {vi ? activePart.craftVi : activePart.craftEn}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi ? activePart.noteVi : activePart.noteEn}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SHEET (5 cols): Interactive Tool Workbench & Field Note Composer */}
        <div className="flex flex-col justify-start gap-4 bg-[var(--ink-surface)] p-4 sm:p-5 lg:col-span-5">
          {/* Tool & Medium Controls */}
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--ink-fg)]">
                {vi ? "Chất liệu & nét vẽ" : "Art medium & stroke"}
              </label>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={vi ? "Đổi chất liệu vẽ" : "Switch art medium"}>
                {INKWELL_THEMES.map((id) => {
                  const active = theme === id;
                  const meta = INKWELL_THEME_META[id];
                  const swatch =
                    id === "chalk"
                      ? mode === "dark"
                        ? "#ffe07d"
                        : "#1c5c58"
                      : meta.swatches.accent;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleThemeChange(id)}
                      className={`ink-touch inline-flex cursor-pointer items-center gap-1 border px-2 py-1 text-xs font-medium transition-colors [border-radius:var(--ink-radius-sm)] ${
                        active
                          ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                          : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/55 text-[var(--ink-fg)] hover:border-[var(--ink-border)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full ring-1 ring-current/35"
                        style={{ backgroundColor: swatch }}
                      />
                      <span>{MEDIUM_SHORT[id][locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[var(--ink-fg)]">
                  {vi ? "Độ dày ngòi" : "Nib weight"}
                </span>
                <SegmentedControl
                  size="sm"
                  aria-label={vi ? "Chọn độ dày ngòi" : "Select nib weight"}
                  value={roughness}
                  onValueChange={handleRoughnessChange}
                  options={INKWELL_ROUGHNESS_LEVELS.map((lvl) => ({
                    value: lvl,
                    label: ROUGHNESS_LABEL[lvl][locale],
                  }))}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[var(--ink-fg)]">
                  {vi ? "Sắc chấm màu" : "Pigment tint"}
                </span>
                <PigmentSwatchPicker
                  options={FIELD_PIGMENTS}
                  value={pigmentHex}
                  size="sm"
                  showLabel={false}
                  showHex={false}
                  onValueChange={handlePigmentChange}
                />
              </div>
            </div>

            {/* Real Ink Depth Slider — directly modulates SVG stroke width, stroke opacity & wash glaze! */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--ink-fg)]">
                  {vi ? "Độ đậm mực & sắc tố" : "Ink & pigment depth"}
                </span>
                <span className="ink-tabular ink-font-mono text-[11px] text-[var(--ink-muted)]">
                  {inkDepth}% · {swMain}px
                </span>
              </div>
              <Slider
                value={inkDepth}
                min={25}
                max={100}
                step={5}
                aria-label={vi ? "Độ đậm mực và sắc tố" : "Ink and pigment depth"}
                onValueChange={handleInkDepthChange}
              />
            </div>
          </div>

          {/* Interactive Field Note Composer (per-part persistent drafts) */}
          <form
            onSubmit={handlePinNote}
            className="space-y-2.5 border-t border-dashed border-[var(--ink-border-subtle)] pt-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="ink-font-serif text-base font-semibold text-[var(--ink-fg)]">
                {vi ? "Tạo thẻ ghi chú thực địa" : "Compose a field note"}
              </h2>
              <span className="ink-font-hand text-xs text-[var(--ink-muted)]">
                #{activePart.num} {vi ? activePart.labelVi : activePart.labelEn}
              </span>
            </div>

            <div className="space-y-2">
              <Input
                value={currentDraft.title}
                onChange={(e) => updateCurrentDraft({ title: e.target.value })}
                aria-label={vi ? "Tiêu đề ghi chú" : "Note title"}
                aria-invalid={Boolean(formError && currentDraft.title.trim().length < 2)}
                placeholder={vi ? "Tiêu đề ghi chú..." : "Field note title..."}
                className="h-9 text-base sm:text-sm"
              />
              <Textarea
                value={currentDraft.body}
                onChange={(e) => updateCurrentDraft({ body: e.target.value })}
                aria-label={vi ? "Nội dung quan sát" : "Observation details"}
                aria-invalid={Boolean(formError && currentDraft.body.trim().length < 5)}
                placeholder={vi ? "Ghi lại màu mực, độ ẩm giấy hoặc nét bút..." : "Record pigment mix, paper tooth, or stroke note..."}
                rows={2}
                className="min-h-[60px] text-base sm:text-sm"
              />
              {formError ? (
                <p role="alert" className="text-xs font-medium text-[var(--ink-danger)]">
                  {formError}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[var(--ink-fg)]">
                <input
                  type="checkbox"
                  checked={includeSeal}
                  onChange={(e) => setIncludeSeal(e.target.checked)}
                  className="h-4 w-4 accent-[var(--ink-seal)]"
                />
                <span>{vi ? "Đóng triện son" : "Add red seal"}</span>
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={history.length === 0}
                  onClick={handleUndo}
                  className="cursor-pointer border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/60 px-2 py-1 text-[11px] font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {vi ? "Hoàn tác" : "Undo"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer border border-transparent px-2 py-1 text-[11px] font-medium text-[var(--ink-muted)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border-subtle)] hover:text-[var(--ink-fg)]"
                >
                  {vi ? "Đặt lại" : "Reset"}
                </button>
                <Button type="submit" size="sm" variant="primary">
                  {vi ? "Dán vào sổ" : "Pin to Journal"}
                </Button>
              </div>
            </div>

            <p className="text-[11px] text-[var(--ink-muted)]">
              {vi
                ? `Màu chấm: ${activePigment.label} · Ghi chú chỉ lưu tạm trong phiên trình duyệt này.`
                : `Pigment: ${activePigment.label} · Notes stay temporarily in this browser session only.`}
            </p>
          </form>
        </div>
      </div>

      {/* Pinned Field Notes Strip (Never drops 7th+ note — paginates display cleanly!) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="ink-font-serif text-lg font-semibold text-[var(--ink-fg)]">
            {vi ? "Thẻ ghi chú đã dán trong sổ" : "Pinned journal notes"}
          </h2>
          <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
            <span className="ink-tabular" data-testid="pinned-notes-count">
              {pinnedNotes.length} {vi ? "thẻ ghi chú" : pinnedNotes.length === 1 ? "note" : "notes"}
            </span>
            {pinnedNotes.length > VISIBLE_NOTES_LIMIT ? (
              <button
                type="button"
                onClick={() => setShowAllNotes((v) => !v)}
                className="cursor-pointer font-medium text-[var(--ink-accent)] underline underline-offset-4"
              >
                {showAllNotes
                  ? vi
                    ? "Thu gọn còn 6 thẻ"
                    : "Show latest 6"
                  : vi
                    ? `Xem đủ ${pinnedNotes.length} thẻ (+${hiddenCount})`
                    : `Show all ${pinnedNotes.length} (+${hiddenCount})`}
              </button>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleNotes.map((note) => {
            const part = SPECIMEN_PARTS.find((p) => p.id === note.partId);
            return (
              <StickyNote
                key={note.id}
                title={note.title}
                tag={`${MEDIUM_SHORT[note.medium][locale]} · ${part ? (vi ? part.labelVi : part.labelEn) : note.pigmentName}`}
                date={note.date}
                tone={note.tone}
                tape
                tapeTone={note.medium === "woodblock" ? "ochre" : note.medium === "watercolor" ? "sage" : "cream"}
                footer={
                  <>
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full border border-[var(--ink-border)]"
                        style={{ backgroundColor: note.pigmentHex }}
                      />
                      <span className="ink-tabular text-[11px] text-[var(--ink-muted)]">
                        {note.pigmentName} · {note.inkDepth}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {note.stamped ? (
                        <WoodblockSeal text={vi ? "KÝ\nHỌA" : "INK\nLOG"} size={30} />
                      ) : null}
                      {pinnedNotes.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => removeNote(note.id)}
                          aria-label={vi ? `Gỡ ghi chú ${note.title}` : `Remove note ${note.title}`}
                          className="cursor-pointer px-1.5 py-0.5 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-danger)]"
                        >
                          {vi ? "Gỡ" : "Remove"}
                        </button>
                      ) : null}
                    </div>
                  </>
                }
              >
                {note.body}
              </StickyNote>
            );
          })}
        </div>
      </div>
    </section>
  );
}

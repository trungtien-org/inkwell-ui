import type { ShowcaseItemDef } from "../components/ShowcaseCard";

const SLUG_ALIASES: Record<string, string[]> = {
  button: ["btn", "cta", "action", "submit", "nút", "bấm", "button"],
  "action-button": ["btn", "async", "loading", "nút"],
  "hold-to-confirm": ["hold", "confirm", "seal", "press", "giữ", "xác nhận"],
  input: ["field", "text", "textfield", "nhập", "ô nhập"],
  textarea: ["multiline", "note", "memo", "văn bản"],
  select: ["dropdown", "picker", "menu", "chọn"],
  combobox: ["autocomplete", "search select", "tìm chọn"],
  dialog: ["modal", "popup", "hộp thoại"],
  "alert-dialog": ["confirm modal", "delete dialog", "cảnh báo"],
  drawer: ["bottom sheet", "panel", "ngăn kéo"],
  sheet: ["slideover", "side panel", "bảng trượt"],
  tabs: ["tab", "switcher", "thẻ"],
  "segmented-control": ["segment", "toggle", "pill switch", "chuyển mục"],
  card: ["panel", "container", "thẻ", "khung"],
  table: ["grid", "rows", "bảng"],
  "data-table": ["table", "sort", "filter", "bảng dữ liệu"],
  toast: ["notification", "snackbar", "thông báo"],
  badge: ["tag", "pill", "chip", "nhãn"],
  switch: ["toggle", "boolean", "công tắc"],
  checkbox: ["check", "tick", "hộp kiểm"],
  slider: ["range", "scrubber", "thanh trượt"],
  "number-stepper": ["stepper", "counter", "quantity", "bộ đếm"],
  "color-swatch-picker": ["swatch", "color", "pigment", "palette", "bảng màu", "sắc tố"],
  rating: ["stars", "brush rating", "đánh giá"],
  meter: ["gauge", "bar", "pigment meter", "thước đo"],
  sparkline: ["mini chart", "trend", "biểu đồ nhỏ"],
  "copy-field": ["clipboard", "command", "chép"],
  "inline-edit": ["editable", "rename", "sửa trực tiếp"],
  "status-dot": ["indicator", "online", "live", "trạng thái"],
  "empty-state": ["blank", "zero state", "trống"],
  "layout-primitives": ["divider", "brush divider", "separator", "marker", "đường kẻ"],
  "doodle-annotations": [
    "sticky",
    "sticky note",
    "paper tape",
    "tape",
    "connector",
    "doodle",
    "underline",
    "circle",
    "highlighter",
    "margin note",
    "ghi chú",
    "băng keo",
    "gạch chân",
  ],
  "woodblock-seal": ["stamp", "seal", "dong ho", "triện", "con dấu", "đông hồ"],
  "sketch-canvas-studio": ["canvas", "draw", "sketch", "freehand", "bảng vẽ", "ký họa"],
  "seal-crafter-studio": ["stamp", "carve", "triện", "khắc dấu"],
  "watercolor-gallery-studio": ["watercolor", "wash", "gallery", "màu nước"],
  "living-botanical-canvas": ["lotus", "botanical", "illustration", "hoa sen", "tranh"],
  "template-sumi-dev": ["ide", "code", "editor", "sumi", "dev"],
  "template-travel-journal": ["journal", "notebook", "diary", "nhật ký", "sổ"],
  "inkwell-provider": ["provider", "theme", "context", "nền tảng"],
  "ink-icons": ["icons", "svg", "glyph", "biểu tượng"],
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Rank catalog items strictly by relevance:
 * exact name/slug > prefix > alias/synonym > substring in name > category > description.
 */
export function rankShowcaseItems(items: ShowcaseItemDef[], rawQuery: string): ShowcaseItemDef[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return items;
  const qNorm = normalize(q);

  const scored: { item: ShowcaseItemDef; score: number; index: number }[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const slug = item.slug.toLowerCase();
    const titleEn = item.title.toLowerCase();
    const titleVi = item.titleVi.toLowerCase();
    const titleViNorm = normalize(item.titleVi);
    const catEn = item.category.toLowerCase();
    const catViNorm = normalize(item.categoryVi);
    const descEn = item.description.toLowerCase();
    const descViNorm = normalize(item.descriptionVi);
    const aliases = SLUG_ALIASES[item.slug] ?? [];

    let score = 0;

    // 1. Exact match on slug or title
    if (slug === q || titleEn === q || titleVi === q || titleViNorm === qNorm) {
      score = 1000;
    }
    // 2. Prefix match on slug or title
    else if (
      slug.startsWith(q) ||
      titleEn.startsWith(q) ||
      titleVi.startsWith(q) ||
      titleViNorm.startsWith(qNorm)
    ) {
      score = 650;
    }
    // 3. Exact or prefix alias match
    else if (
      aliases.some((a) => {
        const an = normalize(a);
        return an === qNorm || an.startsWith(qNorm);
      })
    ) {
      score = 450;
    }
    // 4. Substring inside slug or title
    else if (
      slug.includes(q) ||
      titleEn.includes(q) ||
      titleVi.includes(q) ||
      titleViNorm.includes(qNorm)
    ) {
      score = 300;
    }
    // 5. Substring in aliases
    else if (aliases.some((a) => normalize(a).includes(qNorm))) {
      score = 220;
    }
    // 6. Category match
    else if (catEn.includes(q) || catViNorm.includes(qNorm)) {
      score = 140;
    }
    // 7. Description match
    else if (descEn.includes(q) || descViNorm.includes(qNorm)) {
      score = 60;
    }

    if (score > 0) {
      scored.push({ item, score, index: i });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.map((entry) => entry.item);
}

export type InkwellTheme = "ink" | "draft" | "watercolor" | "woodblock" | "chalk";

export type InkwellMode = "light" | "dark";

export type InkwellRoughness = "subtle" | "hand" | "expressive";

export type InkwellSoundKind =
  | "nib"
  | "pen"
  | "brush"
  | "stamp"
  | "chalk"
  | "page"
  | "success"
  | "toggle";

export const INKWELL_THEMES: readonly InkwellTheme[] = [
  "ink",
  "draft",
  "watercolor",
  "woodblock",
  "chalk",
] as const;

export const INKWELL_MODES: readonly InkwellMode[] = ["light", "dark"] as const;

export const INKWELL_ROUGHNESS_LEVELS: readonly InkwellRoughness[] = [
  "subtle",
  "hand",
  "expressive",
] as const;

export interface InkwellThemeMeta {
  id: InkwellTheme;
  name: string;
  nameVi: string;
  tagline: string;
  taglineVi: string;
  medium: string;
  mediumVi: string;
  swatches: {
    paper: string;
    ink: string;
    accent: string;
    secondary: string;
  };
}

export const INKWELL_THEME_META: Record<InkwellTheme, InkwellThemeMeta> = {
  ink: {
    id: "ink",
    name: "Fountain Ink",
    nameVi: "Mực Sắt & Manga",
    tagline: "Iron-gall penwork, double strokes & diagonal cross-hatching",
    taglineVi: "Nét bút sắt thanh đậm, viền đôi và bóng gạch chéo hữu cơ",
    medium: "Dip Pen & Cotton Paper",
    mediumVi: "Bút mực sắt & giấy bông",
    swatches: {
      paper: "#FAF6EE",
      ink: "#1C1917",
      accent: "#B9382C",
      secondary: "#2E5B4E",
    },
  },
  draft: {
    id: "draft",
    name: "Architect Draft",
    nameVi: "Phác Thảo Kiến Trúc",
    tagline: "Graphite pencil, corner overshoot lines & drafting vellum",
    taglineVi: "Chì graphite, đường gióng vượt góc & giấy can kiến trúc",
    medium: "2B Graphite & Vellum",
    mediumVi: "Chì 2B & giấy vellum",
    swatches: {
      paper: "#F5F3EC",
      ink: "#26303D",
      accent: "#1F5A8A",
      secondary: "#B85D3B",
    },
  },
  watercolor: {
    id: "watercolor",
    name: "Watercolor Wash",
    nameVi: "Màu Nước Giấy Lạnh",
    tagline: "Translucent pigment blooms & botanical washes on cold-press",
    taglineVi: "Màu nước loang tự nhiên & viền sắc tố trên giấy ép lạnh",
    medium: "Cold-Press Pigment Wash",
    mediumVi: "Màu nước & giấy ép lạnh",
    swatches: {
      paper: "#FCF8F0",
      ink: "#2F2722",
      accent: "#2A7B7B",
      secondary: "#D16D54",
    },
  },
  woodblock: {
    id: "woodblock",
    name: "Đông Hồ Woodblock",
    nameVi: "Khắc Gỗ Đông Hồ",
    tagline: "Vietnamese giấy điệp shimmer, mineral vermilion & carved relief",
    taglineVi: "Giấy điệp lấp lánh, màu khoáng son chàm & nét khắc mộc bản",
    medium: "Giấy Điệp & Mineral Woodblock",
    mediumVi: "Giấy điệp & mộc bản",
    swatches: {
      paper: "#F6EED9",
      ink: "#1E1A16",
      accent: "#C03221",
      secondary: "#D49B27",
    },
  },
  chalk: {
    id: "chalk",
    name: "Atelier Chalk",
    nameVi: "Bảng Phấn Cổ Điển",
    tagline: "Dusty pastel chalk strokes on moss slate & warm plaster",
    taglineVi: "Nét phấn bụi mềm màu pastel trên bảng rêu & tường vôi ấm",
    medium: "Pastel Chalk & Slate",
    mediumVi: "Phấn màu & bảng rêu",
    swatches: {
      paper: "#EFECE3",
      ink: "#242D28",
      accent: "#C85A46",
      secondary: "#3A7A68",
    },
  },
};

export const ROUGHNESS_NUMERIC: Record<InkwellRoughness, number> = {
  subtle: 0.55,
  hand: 1.15,
  expressive: 1.9,
};

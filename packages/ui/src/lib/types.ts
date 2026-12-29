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
    tagline: "Iron-gall dip-pen strokes, wobbly ink borders & cross-hatch shadows",
    taglineVi: "Nét bút sắt thanh đậm, viền mực hữu cơ & bóng gạch chéo manga",
    medium: "Dip Pen & Bristol Paper",
    mediumVi: "Bút mực sắt & giấy vẽ mực",
    swatches: {
      paper: "#FDFBF5",
      ink: "#111113",
      accent: "#151518",
      secondary: "#C82828",
    },
  },
  draft: {
    id: "draft",
    name: "Architect Draft",
    nameVi: "Phác Thảo Kiến Trúc",
    tagline: "20px vellum grid, 4-corner overshoot guidelines (+) & graphite ink",
    taglineVi: "Giấy can lưới kỹ thuật 20px, nét chì gióng vượt góc (+) & kích thước",
    medium: "2B Graphite & Vellum Grid",
    mediumVi: "Chì 2B & giấy can lưới",
    swatches: {
      paper: "#EEF4FA",
      ink: "#182B42",
      accent: "#1D4E89",
      secondary: "#C2572A",
    },
  },
  watercolor: {
    id: "watercolor",
    name: "Watercolor Wash",
    nameVi: "Màu Nước Giấy Lạnh",
    tagline: "Multi-layer translucent pigment blooms & soft edge wash — zero harsh lines",
    taglineVi: "Mảng màu nước loang nhiều lớp & viền sắc tố mềm trên giấy ép lạnh",
    medium: "Cold-Press Pigment Wash",
    mediumVi: "Màu nước & giấy ép lạnh",
    swatches: {
      paper: "#FAF5EC",
      ink: "#2A8589",
      accent: "#DB705C",
      secondary: "#F2C25C",
    },
  },
  woodblock: {
    id: "woodblock",
    name: "Đông Hồ Woodblock",
    nameVi: "Khắc Gỗ Đông Hồ",
    tagline: "Vietnamese giấy điệp shimmer, carved double border & mineral vermilion",
    taglineVi: "Giấy điệp vàng đất vân chổi, khung khắc gỗ kép & màu khoáng son chàm",
    medium: "Giấy Điệp & Mineral Woodcut",
    mediumVi: "Giấy điệp & mộc bản Đông Hồ",
    swatches: {
      paper: "#EFE0BD",
      ink: "#1B1612",
      accent: "#C03221",
      secondary: "#D99B26",
    },
  },
  chalk: {
    id: "chalk",
    name: "Atelier Chalk",
    nameVi: "Bảng Phấn Cổ Điển",
    tagline: "Weathered moss blackboard with chalk-dust smudges & pastel strokes",
    taglineVi: "Bảng rêu cổ điển phủ bụi phấn, viền nét phấn đứt & màu phấn pastel",
    medium: "Pastel Chalk & Moss Slate",
    mediumVi: "Phấn màu & bảng xanh rêu",
    swatches: {
      paper: "#1B3128",
      ink: "#F7F5EA",
      accent: "#FFE07D",
      secondary: "#FFA8A8",
    },
  },
};

export const ROUGHNESS_NUMERIC: Record<InkwellRoughness, number> = {
  subtle: 0.55,
  hand: 1.15,
  expressive: 1.9,
};

export type Locale = "en" | "vi";

export type NavRouteKey =
  | "home"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "docs"
  | "releases";

export const COPY = {
  en: {
    brandSubtitle: "Hand-Drawn Craft UI · v2.4",
    skipToContent: "Skip to main content",
    nav: {
      home: "Overview",
      components: "Components",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons",
      skills: "Skills",
      docs: "Docs",
      releases: "Releases",
    },
    heroBadge: "v2.4.0 · React 19 · Tailwind v4 · Zero Pixel Art",
    heroTitlePrefix: "Interfaces sketched with",
    heroTitleUnderline: "living ink",
    heroTitleSuffix: "& pigment",
    heroSubtitle:
      "One unified accessible React 19 component API that transforms across 5 organic art mediums — Fountain Ink, Architect Draft, Cold-Press Watercolor, Vietnamese Đông Hồ Woodblock, and Atelier Chalk (Limestone Light & Moss Dark) — installable immediately via shadcn registry.",
    ctaComponents: "Explore 114 Registry Items",
    ctaStudios: "Open Art Studios",
    mediumsTitle: "Five Tactile Art Mediums, One Unified API",
    mediumsDesc:
      "Every tile below runs in an isolated <InkwellProvider target=\"self\"> stage. Toggle Light/Dark above to compare all 10 worlds — including Limestone Chalk Light vs Moss Blackboard Dark.",
    craftTitle: "Built on Procedural Craft & Vietnamese Heritage",
    craftCards: [
      {
        title: "Deterministic Sketch Engine",
        body: "Zero-dependency Mulberry32 seeded Bézier bowing, double-stroke overlaps, and rotated scanline hachure shading — organic yet 100% jitter-free across React re-renders.",
      },
      {
        title: "Đông Hồ Giấy Điệp & Woodblock",
        body: "Inspired by Bắc Ninh's handmade scallop-shell paper, burnt bamboo-leaf black outlines, Thiên Thai vermilion seals, pagoda-tree ochre, and indigo leaf pigments.",
      },
      {
        title: "Watercolor Edge Bloom & Foley",
        body: "SVG feTurbulence displacement + alpha-boosted pigment edge rings, viewport-aware procedural Canvas paintings, and zero-asset Web Audio pen/brush foley.",
      },
      {
        title: "Verified Bilingual Typography",
        body: "Native Vietnamese diacritic harmony using Shantell Sans, Patrick Hand, Lora, Be Vietnam Pro, and JetBrains Mono — crisp at every size.",
      },
    ],
    vietTypeDemoTitle: "Vietnamese Diacritics & Editorial Proof",
    vietTypeQuote:
      "Nghệ thuật vẽ tay hữu cơ trên giấy điệp — Đậm nhạt nét mực tàu, phác thảo chì kiến trúc, màu nước loang dịu và mộc bản Đông Hồ.",
    quickInstallTitle: "Install Immediately via shadcn Registry",
    footerNote: "Crafted with organic SVG paths, mineral pigments & React 19. Strictly non-pixel · v2.4.0.",
    roughnessLabels: { subtle: "Subtle", hand: "Hand", expressive: "Expressive" },
  },
  vi: {
    brandSubtitle: "Thư Viện UI Vẽ Tay · v2.4",
    skipToContent: "Chuyển tới nội dung chính",
    nav: {
      home: "Tổng Quan",
      components: "Component",
      blocks: "Khối",
      studios: "Xưởng Vẽ",
      templates: "Mẫu",
      icons: "Icon",
      skills: "AI Skills",
      docs: "Tài Liệu",
      releases: "Phát Hành",
    },
    heroBadge: "v2.4.0 · React 19 · Tailwind v4 · Không Pixel Art",
    heroTitlePrefix: "Giao diện vẽ bằng",
    heroTitleUnderline: "mực sống",
    heroTitleSuffix: "& sắc màu thủ công",
    heroSubtitle:
      "Một bộ API React 19 thống nhất chuyển hóa tức thì qua 5 chất liệu hội họa hữu cơ — Mực Sắt, Phác Thảo Kiến Trúc, Màu Nước Giấy Lạnh, Tranh Khắc Gỗ Đông Hồ và Phấn & Đá Vôi (Sáng & Tối tách biệt) — cài trực tiếp ngay qua shadcn registry.",
    ctaComponents: "Khám Phá 114 Mục Registry",
    ctaStudios: "Mở Xưởng Vẽ",
    mediumsTitle: "Năm Chất Liệu Hội Họa, Một Bộ API Thống Nhất",
    mediumsDesc:
      "Mỗi ô bên dưới chạy độc lập với <InkwellProvider target=\"self\">. Đổi Sáng/Tối ở thanh trên để đối chiếu cả 10 thế giới — đặc biệt Tường Vôi Phấn Than (Sáng) vs Bảng Xanh Rêu (Tối).",
    craftTitle: "Chắt Lọc Thủ Công Hội Họa & Bản Sắc Đông Hồ Việt Nam",
    craftCards: [
      {
        title: "Động Cơ Nét Vẽ Hữu Cơ Ổn Định",
        body: "Tự sinh đường cong Bézier có độ võng cổ tay, nét đôi chồng nhẹ và bóng gạch chéo (hachure) theo hạt giống cố định — tuyệt đối không rung giật khi re-render.",
      },
      {
        title: "Giấy Điệp & Mộc Bản Đông Hồ",
        body: "Lấy cảm hứng từ tranh dân gian Bắc Ninh: nền giấy dó phủ bột sò điệp lấp lánh, màu đỏ sỏi son Thiên Thai, vàng hoa hoè, xanh chàm và dấu triện cá nhân.",
      },
      {
        title: "Loang Màu Nước & Âm Thanh Bút Giấy",
        body: "Bộ lọc SVG tạo viền sắc tố loang đặc trưng của màu nước, tranh Canvas tự đóng băng khi cuộn khuất màn hình và âm thanh Web Audio tiếng ngòi bút, cọ nước.",
      },
      {
        title: "Kiểu Chữ Tiếng Việt Có Dấu Chuẩn Đẹp",
        body: "Kết hợp Shantell Sans, Patrick Hand, Lora, Be Vietnam Pro và JetBrains Mono — mọi dấu hỏi, ngã, nặng, mũ đều hài hòa, không vỡ nét.",
      },
    ],
    vietTypeDemoTitle: "Kiểm Chứng Hiển Thị Dấu Tiếng Việt",
    vietTypeQuote:
      "Nghệ thuật vẽ tay hữu cơ trên giấy điệp — Đậm nhạt nét mực tàu, phác thảo chì kiến trúc, màu nước loang dịu và mộc bản Đông Hồ.",
    quickInstallTitle: "Cài Chạy Thật Ngay Qua shadcn Registry",
    footerNote: "Chế tác bằng đường vẽ SVG hữu cơ, sắc tố khoáng tự nhiên & React 19. Tuyệt đối không dùng pixel art · v2.4.0.",
    roughnessLabels: { subtle: "Mảnh", hand: "Vẽ tay", expressive: "Phóng khoáng" },
  },
} as const;

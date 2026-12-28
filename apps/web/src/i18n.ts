export type Locale = "en" | "vi";

export type NavTab = "overview" | "components" | "blocks" | "studios" | "templates" | "docs";

export const COPY = {
  en: {
    brandSubtitle: "Hand-Drawn Craft UI",
    nav: {
      overview: "Overview",
      components: "Components",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      docs: "Docs & AI",
    },
    heroBadge: "React 19 · Tailwind v4 · Zero Pixel Art",
    heroTitlePrefix: "Interfaces sketched with",
    heroTitleUnderline: "living ink & pigment",
    heroSubtitle:
      "One unified accessible React 19 component API that transforms across 5 organic art mediums — Fountain Ink, Architect Draft, Cold-Press Watercolor, Vietnamese Đông Hồ Woodblock, and Atelier Chalkboard — in Light & Dark modes.",
    ctaComponents: "Explore 50+ Components",
    ctaStudios: "Open Art Studios",
    mediumsTitle: "Five Tactile Art Mediums, One Unified API",
    mediumsDesc:
      "Every tile below runs in an isolated <InkwellProvider target=\"self\"> stage. Click any medium to transform the entire site.",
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
    quickInstallTitle: "Dual Distribution & AI-Native Ready",
    footerNote: "Crafted with organic SVG paths, mineral pigments & React 19. Strictly non-pixel.",
    roughnessLabels: { subtle: "Subtle", hand: "Hand", expressive: "Expressive" },
  },
  vi: {
    brandSubtitle: "Thư Viện UI Vẽ Tay",
    nav: {
      overview: "Tổng Quan",
      components: "Component",
      blocks: "Khối Minh Họa",
      studios: "Xưởng Sáng Tạo",
      templates: "Mẫu Ứng Dụng",
      docs: "Tài Liệu & AI",
    },
    heroBadge: "React 19 · Tailwind v4 · Không Pixel Art",
    heroTitlePrefix: "Giao diện vẽ bằng",
    heroTitleUnderline: "mực sống & sắc màu thủ công",
    heroSubtitle:
      "Một bộ API React 19 thống nhất chuyển hóa tức thì qua 5 chất liệu hội họa hữu cơ — Mực Sắt, Phác Thảo Kiến Trúc, Màu Nước Giấy Lạnh, Tranh Khắc Gỗ Đông Hồ và Bảng Phấn — ở cả chế độ Sáng & Tối.",
    ctaComponents: "Khám phá 50+ Component",
    ctaStudios: "Mở Xưởng Sáng Tạo",
    mediumsTitle: "Năm Chất Liệu Hội Họa, Một Bộ API Thống Nhất",
    mediumsDesc:
      "Mỗi ô bên dưới chạy độc lập với <InkwellProvider target=\"self\">. Bấm vào bất kỳ chất liệu nào để chuyển toàn trang.",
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
    quickInstallTitle: "Phân Phối Kép & Hỗ Trợ AI Agent Toàn Diện",
    footerNote: "Chế tác bằng đường vẽ SVG hữu cơ, sắc tố khoáng tự nhiên & React 19. Tuyệt đối không dùng pixel art.",
    roughnessLabels: { subtle: "Mảnh", hand: "Vẽ tay", expressive: "Phóng khoáng" },
  },
} as const;

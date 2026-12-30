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
    brandSubtitle: "Field Sketchbook UI",
    skipToContent: "Skip to main content",
    nav: {
      home: "Sketchbook",
      components: "Catalog",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons",
      skills: "Skills",
      docs: "Docs",
      releases: "Releases",
    },
    heroTitle: "A field sketchbook for React interfaces",
    heroLead:
      "Select a botanical detail, switch art medium or ink nib, and pin a real field note — every control on this page is built with Inkwell UI.",
    ctaCatalog: "Open Catalog",
    ctaDocs: "Docs & Install",
    mediumsTitle: "Five art mediums, one shared API",
    mediumsDesc:
      "Each tile renders inside its own isolated stage. Switch Light or Dark to compare limestone plaster against the moss chalkboard.",
    controlsTitle: "Everyday controls on calm paper",
    controlsDesc:
      "Buttons, inputs, steppers, color swatches, and seal confirmations that adapt their border, weight, and pigment automatically.",
    developerTitle: "For developers",
    developerDesc:
      "Install individual components directly via the shadcn registry or inspect the standalone CLI, MCP server, and bilingual typography setup.",
    footerNote: "Inkwell UI — organic SVG ink, watercolor, drafting, Đông Hồ woodblock & chalk components for React 19.",
    roughnessLabels: { subtle: "Fine", hand: "Hand", expressive: "Bold" },
  },
  vi: {
    brandSubtitle: "Sổ Ký Họa Giao Diện",
    skipToContent: "Chuyển tới nội dung chính",
    nav: {
      home: "Sổ Ký Họa",
      components: "Sổ Mẫu",
      blocks: "Khối",
      studios: "Xưởng Vẽ",
      templates: "Ứng Dụng",
      icons: "Biểu Tượng",
      skills: "AI Skills",
      docs: "Tài Liệu",
      releases: "Phát Hành",
    },
    heroTitle: "Sổ ký họa thực địa cho giao diện React",
    heroLead:
      "Chọn từng chi tiết cành sen, đổi chất liệu hoặc ngòi bút và dán thẻ ghi chú thật — mọi điều khiển trên trang đều ghép từ chính Inkwell UI.",
    ctaCatalog: "Mở Sổ Mẫu",
    ctaDocs: "Tài Liệu & Cài Đặt",
    mediumsTitle: "Năm chất liệu hội họa, một bộ API",
    mediumsDesc:
      "Mỗi ô thử chạy độc lập theo chất liệu riêng. Bật Tối/Sáng để thấy rõ tường phấn đá vôi tách biệt hẳn bảng xanh rêu.",
    controlsTitle: "Điều khiển thường dùng trên nền giấy dịu",
    controlsDesc:
      "Nút bấm, ô nhập, bộ đếm, bảng chọn màu và dấu triện xác nhận tự đổi đường nét, tỷ lệ và sắc tố theo chất liệu đang chọn.",
    developerTitle: "Dành cho lập trình viên",
    developerDesc:
      "Cài từng mục trực tiếp qua shadcn registry, hoặc xem cấu hình CLI độc lập, máy chủ MCP và bộ font tiếng Việt có dấu.",
    footerNote: "Inkwell UI — thành phần giao diện mực tàu, phác thảo, màu nước, mộc bản Đông Hồ và phấn vẽ cho React 19.",
    roughnessLabels: { subtle: "Mảnh", hand: "Vẽ tay", expressive: "Đậm nét" },
  },
} as const;

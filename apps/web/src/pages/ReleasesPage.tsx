import { Badge, WoodblockSeal } from "inkwell-ui";
import type { Locale } from "../i18n";

interface ReleaseEntry {
  version: string;
  date: string;
  tag: string;
  titleEn: string;
  titleVi: string;
  highlightsEn: string[];
  highlightsVi: string[];
}

const RELEASES: ReleaseEntry[] = [
  {
    version: "v2.2.0",
    date: "2026-12-29",
    tag: "Latest",
    titleEn: "Production Distribution Overhaul, SPA Docs Router, Chalk Light & Sumi Dev Studio",
    titleVi: "Đại Tu Phân Phối Chuẩn Production, SPA Router, Phấn Sáng & Sumi Dev Studio",
    highlightsEn: [
      "Scoped packages to @trungtien-org/inkwell-ui & @trungtien-org/inkwell-ui-cli (v2.2.0), bundled MIT LICENSE, and added non-preflight theme.css export.",
      "Rewrote 100% of shadcn registry JSON files to zero relative ../ imports (@/lib/inkwell/* & @/components/ui/inkwell/*) with full HTTPS URL registryDependencies — verified via real Vite 6 + React 19 + Tailwind v4 shadcn install smoke test.",
      "Bundled registry JSON, llms.txt, and 8 AI skills directly into packages/cli/dist/assets/ with remote fallback + added CLI diff command so CLI & MCP run 100% standalone outside the monorepo.",
      "Separated Chalk Light (warm limestone plaster, charcoal & teal chalk, WCAG AA) cleanly from Chalk Dark (classic moss-green classroom blackboard).",
      "Added TemplateSumiDevStudio (template-sumi-dev) inspired by Sumi — bringing the registry to 102 items (101/101 live interactive).",
      "Built full SPA router with URL sync, /docs/:slug Component Detail pages (auto-extracted TS Props, 5-medium local preview), /icons, /skills, /releases, Sketch404 NotFound, favicon.svg, og.png, robots.txt, and sitemap.xml.",
      "Passed all 5 Knowns UI executable checkers (surface-theming, alignment, accessibility, data-presentation, motion-choreography) with 0 issues across UI & Web.",
    ],
    highlightsVi: [
      "Chuyển scope gói sang @trungtien-org/inkwell-ui & @trungtien-org/inkwell-ui-cli (v2.2.0), kèm MIT LICENSE và thêm bản CSS không preflight theme.css.",
      "Chuyển đổi 100% file JSON shadcn registry sang alias @/lib/inkwell/* & @/components/ui/inkwell/* (0 import tương đối ../) với 100% registryDependencies dạng HTTPS URL — đã kiểm chứng cài thật trên Vite 6 + React 19 + Tailwind v4.",
      "Đóng gói sẵn toàn bộ registry JSON, llms.txt và 8 AI skill vào packages/cli/dist/assets/ kèm fallback từ Pages và bổ sung lệnh CLI diff để chạy độc lập 100% ngoài monorepo.",
      "Tách biệt hoàn toàn Phấn Sáng (tường vôi sáng ấm, nét phấn than & xanh trầm đạt WCAG AA) khỏi Phấn Tối (bảng phấn xanh rêu cổ điển).",
      "Bổ sung mẫu TemplateSumiDevStudio (template-sumi-dev) lấy cảm hứng từ Sumi — nâng tổng số lên 102 mục registry (101/101 chạy live).",
      "Hoàn thiện SPA router đồng bộ URL, trang chi tiết /docs/:slug (bảng TS Props tự động, chuyển 5 chất liệu trực tiếp), trang /icons, /skills, /releases, 404 (Sketch404), favicon.svg, og.png, robots.txt và sitemap.xml.",
      "Vượt qua cả 5 bộ kiểm định Knowns UI (surface-theming, alignment, accessibility, data-presentation, motion-choreography) với 0 lỗi trên toàn bộ UI & Web.",
    ],
  },
  {
    version: "v2.1.0",
    date: "2026-12-29",
    tag: "Visual Craft",
    titleEn: "5 Distinct Art Mediums Overhaul & Native Card Architecture",
    titleVi: "Đại Tu 5 Chất Liệu Hội Họa Tách Biệt & Khung Thẻ Bản Địa",
    highlightsEn: [
      "Isolated CSS custom property frame architecture guaranteeing zero cross-theme leakage inside nested <InkwellProvider target=\"self\"> stages.",
      "Distinct hand-drawn visual vignettes and borders for Fountain Ink, Architect Draft, Watercolor Wash, Đông Hồ Woodblock, and Atelier Chalk.",
    ],
    highlightsVi: [
      "Kiến trúc CSS custom property cô lập hoàn toàn cho từng sân khấu <InkwellProvider target=\"self\">.",
      "Viền, bóng và họa tiết tách biệt rõ rệt giữa Mực Sắt, Phác Thảo Kiến Trúc, Màu Nước, Khắc Gỗ Đông Hồ và Bảng Phấn.",
    ],
  },
  {
    version: "v2.0.0",
    date: "2026-12-28",
    tag: "100% Live Parity",
    titleEn: "101 Hand-Drawn Registry Items & 100% Live Interactive Showcase",
    titleVi: "101 Mục Registry Vẽ Tay & 100% Trình Diễn Tương Tác Trực Tiếp",
    highlightsEn: [
      "Expanded catalog to 54 accessible Base UI components, 46 illustrated blocks/studios/templates, and 65 custom organic SVG icons.",
      "Added automated showcase coverage verification script and bilingual EN/VI showcase.",
    ],
    highlightsVi: [
      "Mở rộng lên 54 component nền tảng, 46 khối minh họa / xưởng vẽ / mẫu ứng dụng và 65 biểu tượng SVG vẽ tay.",
      "Bổ sung script kiểm chứng độ phủ showcase tự động và tài liệu song ngữ Anh/Việt.",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-12-28",
    tag: "Foundation",
    titleEn: "Initial Inkwell UI Architecture, Sketch Engine & Đông Hồ Heritage",
    titleVi: "Khởi Tạo Kiến Trúc Inkwell UI, Động Cơ Nét Vẽ & Di Sản Đông Hồ",
    highlightsEn: [
      "Created deterministic Mulberry32 sketch engine, zero-asset Web Audio paper foley, 3 interactive art studios, and GitHub Pages live registry.",
    ],
    highlightsVi: [
      "Xây dựng động cơ nét vẽ Mulberry32 không rung giật, âm thanh bút giấy Web Audio, 3 xưởng vẽ tương tác và registry tĩnh trên GitHub Pages.",
    ],
  },
];

export function ReleasesPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="seal">CHANGELOG</Badge>
            <Badge variant="wash">SemVer · Keep a Changelog</Badge>
          </div>
          <h1 className="ink-font-display text-3xl font-bold">
            {vi ? "Lịch Sử Phát Hành Inkwell UI" : "Inkwell UI Release Notes"}
          </h1>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Theo dõi từng mốc nâng cấp từ phiên bản khởi tạo đến chuẩn production v2.2.0."
              : "Every milestone from initial foundation to the v2.2.0 production overhaul."}
          </p>
        </div>
        <WoodblockSeal text={"V2.2\nSEAL"} size={56} />
      </header>

      <div className="space-y-6">
        {RELEASES.map((rel) => (
          <article key={rel.version} className="ink-frame space-y-3 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="ink-font-display text-2xl font-bold text-[var(--ink-fg)]">
                  {rel.version}
                </h2>
                <Badge variant={rel.version === "v2.2.0" ? "seal" : "wash"}>{rel.tag}</Badge>
              </div>
              <time className="ink-font-mono text-xs text-[var(--ink-muted)]">{rel.date}</time>
            </div>
            <h3 className="ink-font-serif text-base font-semibold text-[var(--ink-fg)]">
              {vi ? rel.titleVi : rel.titleEn}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {(vi ? rel.highlightsVi : rel.highlightsEn).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

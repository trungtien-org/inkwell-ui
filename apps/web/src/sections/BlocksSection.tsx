import {
  ComicPanel,
  ComicPanelGrid,
  DoodleUnderline,
  FlashcardDeck,
  HighlighterMark,
  IllustratedTimeline,
  LivingBotanicalCanvas,
  MarginNote,
  SketchBox,
  SketchChart,
  SpeechBubble,
  StorybookCallout,
  WatercolorWashCard,
  WoodblockSeal,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export function BlocksSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";

  return (
    <div className="space-y-10">
      <div className="space-y-1.5">
        <h2 className="ink-font-display text-3xl font-bold">
          {vi ? "Khối Minh Họa & Thành Phần Đặc Trưng" : "Signature Illustrated Blocks"}
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Mỗi khối được chế tác riêng bằng động cơ nét vẽ SVG, bộ lọc màu nước và nghệ thuật mộc bản."
            : "Hand-crafted illustrated blocks powered by our deterministic sketch engine, watercolor SVG filters, and procedural canvases."}
        </p>
      </div>

      {/* SketchBox fill styles */}
      <section className="space-y-3">
        <h3 className="ink-font-display text-xl font-semibold">SketchBox / HandDrawnFrame</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SketchBox seed="sb-1" fillStyle="none">
            <h4 className="ink-font-display font-semibold">Double-Stroke Paper</h4>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {vi
                ? "Đường viền đôi sinh tự động theo kích thước khung, không rung giật khi re-render."
                : "Deterministic double-stroke SVG frame adapting via ResizeObserver."}
            </p>
          </SketchBox>
          <SketchBox seed="sb-2" fillStyle="hachure">
            <h4 className="ink-font-display font-semibold">Diagonal Hachure Fill</h4>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {vi
                ? "Bóng gạch chéo cắt theo đa giác xoay góc -40° như bút mực truyện tranh."
                : "Rotated scanline pen hatching inside the organic frame."}
            </p>
          </SketchBox>
          <SketchBox seed="sb-3" fillStyle="wash" overshoot={7}>
            <h4 className="ink-font-display font-semibold">Draft Overshoot + Wash</h4>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {vi
                ? "Đường gióng vượt góc kiến trúc kết hợp nền loang màu nước dịu nhẹ."
                : "Architectural overshoot corners paired with layered translucent pigment wash."}
            </p>
          </SketchBox>
        </div>
      </section>

      {/* WatercolorWashCard + WoodblockSeal */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <WatercolorWashCard
          palette="dongho"
          title={vi ? "Hương Sắc Đông Hồ" : "Đông Hồ Pigment Wash"}
          subtitle={vi ? "Giấy điệp · Đỏ son · Vàng hoè" : "Giấy điệp · Vermilion · Ochre"}
        >
          <p className="text-sm leading-relaxed text-[var(--ink-fg)]">
            {vi ? (
              <>
                Kết hợp <DoodleUnderline variant="arc">viền loang màu nước</DoodleUnderline> và{" "}
                <HighlighterMark tone="butter">tông giấy ấm tự nhiên</HighlighterMark>.
              </>
            ) : (
              <>
                Blends <DoodleUnderline variant="arc">SVG edge-bloom washes</DoodleUnderline> with{" "}
                <HighlighterMark tone="butter">warm archival paper tones</HighlighterMark>.
              </>
            )}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <WoodblockSeal text={"ĐÔNG\nHỒ"} shape="square" size={56} />
            <WoodblockSeal text={"AN\nNHIÊN"} shape="oval" carveStyle="yang" size={52} />
            <WoodblockSeal text="SEN" shape="gourd" size={52} />
          </div>
        </WatercolorWashCard>

        <WatercolorWashCard
          palette="botanical"
          title={vi ? "Thảo Mộc Sương Sớm" : "Botanical Morning"}
          subtitle={vi ? "Lục chàm & Xanh lá trúc" : "Teal · Sage · Sunlit Gold"}
        >
          <p className="text-sm leading-relaxed text-[var(--ink-fg)]">
            {vi
              ? "Bộ lọc feTurbulence + feDisplacementMap tái hiện viền đọng sắc tố màu nước chân thực."
              : "Chained feTurbulence and feDisplacementMap recreate authentic wet-edge pigment rings."}
          </p>
          <MarginNote className="mt-3" author="Inkwell Atelier">
            {vi ? "Hiệu ứng chạy thuần SVG/CSS — không cần ảnh PNG nặng." : "100% vector SVG & CSS — zero heavy bitmap textures."}
          </MarginNote>
        </WatercolorWashCard>

        <WatercolorWashCard
          palette="sunset"
          title={vi ? "Hoàng Hôn Phố Cổ" : "Terracotta Dusk"}
          subtitle={vi ? "Đất nung · Hổ phách · Hoa hồng" : "Terracotta · Amber · Dusty Rose"}
        >
          <p className="text-sm leading-relaxed text-[var(--ink-fg)]">
            {vi
              ? "Lý tưởng cho nhật ký du lịch, sách truyện thiếu nhi, hoặc thẻ giới thiệu sản phẩm sáng tạo."
              : "Ideal for illustrated journals, storybook interfaces, and warm editorial showcases."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <DoodleUnderline variant="double">{vi ? "Gạch đôi" : "Double Line"}</DoodleUnderline>
            <DoodleUnderline variant="brush">{vi ? "Nét cọ" : "Brush Sweep"}</DoodleUnderline>
          </div>
        </WatercolorWashCard>
      </section>

      {/* ComicPanelGrid & SpeechBubble */}
      <section className="space-y-3">
        <h3 className="ink-font-display text-xl font-semibold">ComicPanelGrid & SpeechBubble</h3>
        <ComicPanelGrid columns={3}>
          <ComicPanel caption={vi ? "Cảnh 1 · Khởi Thảo" : "Panel 1 · First Sketch"} panelNumber="01">
            <SpeechBubble speaker={vi ? "Họa sĩ" : "Illustrator"}>
              {vi
                ? "Bắt đầu bằng một nét bút sắt thật tự nhiên, đừng quá thẳng cứng!"
                : "Start with a warm, slightly bowed fountain-pen stroke — never sterile straight lines!"}
            </SpeechBubble>
          </ComicPanel>
          <ComicPanel caption={vi ? "Cảnh 2 · Chấm Màu" : "Panel 2 · Wash"} panelNumber="02" tone="wash">
            <SpeechBubble variant="thought" tail="right" speaker={vi ? "Cọ nước" : "Watercolor Muse"}>
              {vi
                ? "Thêm chút xanh chàm và đỏ son để trang giấy có hơi thở sống động..."
                : "Let a touch of indigo and vermilion bloom gently along the cold-press edge..."}
            </SpeechBubble>
          </ComicPanel>
          <ComicPanel caption={vi ? "Cảnh 3 · Đóng Triện" : "Panel 3 · Sealed"} panelNumber="03" tone="hatch">
            <div className="flex items-center justify-between gap-2">
              <SpeechBubble variant="whisper" speaker={vi ? "Nghệ nhân" : "Master Carver"}>
                {vi ? "Đóng dấu mộc bản — hoàn tất tác phẩm!" : "Stamp the cinnabar seal — ready to ship!"}
              </SpeechBubble>
              <WoodblockSeal text="OK" shape="circle" size={48} />
            </div>
          </ComicPanel>
        </ComicPanelGrid>
      </section>

      {/* Chart + Timeline + StorybookCallout */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <SketchChart
            title={vi ? "Mức độ yêu thích 5 Chất liệu (Khảo sát Studio)" : "Sketchy Hachure Chart · Medium Adoption"}
            data={[
              { label: "Ink", value: 94 },
              { label: "Draft", value: 82 },
              { label: "Water", value: 96 },
              { label: "Đông Hồ", value: 98 },
              { label: "Chalk", value: 86 },
            ]}
          />
          <StorybookCallout
            quote={
              vi
                ? "Một giao diện đẹp không cần lạnh lẽo như máy móc — nó có thể ấm áp như trang sổ phác thảo mở ra mỗi sáng bên tách trà."
                : "Great software does not need to feel cold and clinical — it can feel as inviting as an open sketchbook beside morning tea."
            }
            attribution={vi ? "Tuyên ngôn Inkwell UI" : "The Inkwell UI Manifesto"}
            sealText={vi ? "MỰC\nVẼ" : "INK\nART"}
          />
        </div>

        <div className="space-y-5 lg:col-span-6">
          <IllustratedTimeline
            entries={
              vi
                ? [
                    {
                      id: "t1",
                      date: "Bước 01 · Nghiên Cứu",
                      title: "Chắt lọc Rough.js, Màu Nước & Tranh Đông Hồ",
                      description: "Khóa thuật toán nét vẽ deterministic và bảng màu khoáng giấy điệp.",
                      tag: "Manifesto",
                    },
                    {
                      id: "t2",
                      date: "Bước 02 · Chế Tác",
                      title: "32 Base UI + 18 Khối Minh Họa + 45 Icon SVG",
                      description: "Đạt chuẩn trợ năng Base UI và hiển thị mượt trên cả 5 chất liệu.",
                      tag: "Components",
                    },
                    {
                      id: "t3",
                      date: "Bước 03 · Hệ Sinh Thái AI",
                      title: "Registry JSON, CLI, stdio MCP Server & 8 Skills",
                      description: "Sẵn sàng để con người và AI agent cùng thiết kế giao diện có hồn.",
                      tag: "AI-Native",
                    },
                  ]
                : [
                    {
                      id: "t1",
                      date: "Step 01 · Research",
                      title: "Rough Geometry, Watercolor Physics & Đông Hồ Pigments",
                      description: "Locked deterministic sketchy paths and natural mineral palettes.",
                      tag: "Manifesto",
                    },
                    {
                      id: "t2",
                      date: "Step 02 · Craft",
                      title: "32 Base UI + 18 Illustrated Blocks + 45 Organic Icons",
                      description: "Accessible Base UI primitives transforming across 5 art mediums.",
                      tag: "Components",
                    },
                    {
                      id: "t3",
                      date: "Step 03 · AI Ecosystem",
                      title: "Registry JSON, CLI, stdio MCP Server & 8 AI Skills",
                      description: "Ready for both human designers and autonomous AI coding agents.",
                      tag: "AI-Native",
                    },
                  ]
            }
          />
        </div>
      </section>

      {/* FlashcardDeck + LivingBotanicalCanvas */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FlashcardDeck
          cards={
            vi
              ? [
                  {
                    id: "f1",
                    tag: "Màu Nước",
                    front: "Bộ lọc SVG nào tạo hiệu ứng viền sắc tố loang (edge bloom)?",
                    back: "feTurbulence + feDisplacementMap kết hợp feGaussianBlur và feColorMatrix khuếch đại alpha.",
                  },
                  {
                    id: "f2",
                    tag: "Hiệu Năng",
                    front: "LivingBotanicalCanvas làm gì khi người dùng cuộn khuất khỏi khung nhìn?",
                    back: "Tự động đóng băng vòng lặp requestAnimationFrame qua IntersectionObserver để tiết kiệm CPU/pin.",
                  },
                ]
              : [
                  {
                    id: "f1",
                    tag: "Watercolor",
                    front: "Which SVG filter chain creates authentic pigment edge bloom?",
                    back: "feTurbulence + feDisplacementMap followed by feGaussianBlur and an alpha-boosting feColorMatrix.",
                  },
                  {
                    id: "f2",
                    tag: "Performance",
                    front: "What does LivingBotanicalCanvas do when scrolled out of viewport?",
                    back: "Automatically pauses its requestAnimationFrame loop via IntersectionObserver and respects prefers-reduced-motion.",
                  },
                ]
          }
        />

        <LivingBotanicalCanvas
          scene="bamboo"
          height={290}
          caption={vi ? "Trúc Mưa Mực Tàu · Procedural Sumi-e Canvas" : "Sumi-e Bamboo in Rain · Procedural Canvas"}
        />
      </section>
    </div>
  );
}

/**
 * @registry name="template-edtech-lesson" type="block" title="TemplateEdTechLesson" description="Full-App Template #1: Interactive Illustrated EdTech Lesson & Quiz workspace featuring FlashcardDeck, marginalia, interactive quiz checking, and bilingual EN/VI content." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Alert } from "../components/alert";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Progress } from "../components/progress";
import { BookOpenIcon, CheckIcon, SparkleIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { DoodleUnderline, HighlighterMark, MarginNote } from "./doodle-annotations";
import { FlashcardDeck, type FlashcardItem } from "./flashcard-deck";
import { WoodblockSeal } from "./woodblock-seal";

export interface TemplateEdTechLessonProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

const CARDS_EN: FlashcardItem[] = [
  {
    id: "diep",
    tag: "Paper Craft",
    front: "What gives Đông Hồ prints their soft shimmering background?",
    frontHint: "Hint: Harvested from coastal seashells & mixed with rice paste",
    back: "Giấy Điệp — handmade dó bark paper brushed with crushed marine scallop shells (sò điệp) suspended in glutinous rice paste.",
    note: "This natural mineral coating preserves colors for decades.",
  },
  {
    id: "outline",
    tag: "Woodblock Order",
    front: "When is the black charcoal outline woodblock stamped in Đông Hồ?",
    frontHint: "Contrast with Western printmaking",
    back: "Last! Color blocks (red ochre, pagoda-tree yellow, indigo) are stamped first; the burnt bamboo-leaf black key block unifies the composition at the end.",
  },
  {
    id: "bowing",
    tag: "Procedural Ink",
    front: "Why do hand-drawn lines never look rigidly straight?",
    frontHint: "Rough.js / Inkwell geometry principle",
    back: "Human wrist arcs create subtle perpendicular bowing and overlapping double-strokes — seeded deterministically so UI never jitters on re-render.",
  },
];

const CARDS_VI: FlashcardItem[] = [
  {
    id: "diep",
    tag: "Giấy Thủ Công",
    front: "Điều gì tạo nên ánh lấp lánh dịu mắt trên nền tranh dân gian Đông Hồ?",
    frontHint: "Gợi ý: Nguyên liệu từ biển kết hợp cùng hồ nếp",
    back: "Giấy Điệp — giấy dó thủ công được quét lớp bột vỏ sò điệp nghiền mịn trộn hồ nếp, tạo bề mặt ánh ngọc trai bền màu hàng chục năm.",
    note: "Đây là cảm hứng gốc cho bảng màu ấm của chủ đề Woodblock.",
  },
  {
    id: "outline",
    tag: "Kỹ Thuật Mộc Bản",
    front: "Trong kỹ thuật in tranh Đông Hồ, bản khắc nét đen được đóng ở bước nào?",
    frontHint: "Khác với nhiều kỹ thuật in phương Tây",
    back: "Ở bước cuối cùng! Các mảng màu khoáng tự nhiên (đỏ sỏi son, vàng hoa hoè, xanh chàm) được in trước rồi bản nét đen than lá tre chốt bố cục.",
  },
  {
    id: "bowing",
    tag: "Động Cơ Nét Vẽ",
    front: "Vì sao nét vẽ tay trong Inkwell không bị rung giật khi React re-render?",
    frontHint: "Nguyên lý Seeded PRNG",
    back: "Mỗi khung hình sinh đường cong Bézier từ hàm băm hạt giống (seed) cố định — vừa tự nhiên có độ võng cổ tay, vừa tuyệt đối ổn định.",
  },
];

export function TemplateEdTechLesson({
  locale = "en",
  className,
  ...props
}: TemplateEdTechLessonProps) {
  const vi = locale === "vi";
  const { playSound } = useInkwell();
  const [selectedOpt, setSelectedOpt] = React.useState<number | null>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [masteredCount, setMasteredCount] = React.useState(0);

  const quizOptions = vi
    ? [
        "Than lá tre đốt (đen), sỏi son Thiên Thai (đỏ), hoa hoè (vàng), lá chàm (xanh)",
        "Màu acrylic tổng hợp pha dầu bóng công nghiệp",
        "Mực in laser CMYK tiêu chuẩn trên giấy bóng",
      ]
    : [
        "Burnt bamboo leaves (black), red ochre gravel (red), pagoda-tree flower (yellow), indigo leaf (blue)",
        "Synthetic neon acrylics mixed with petroleum lacquer",
        "Standard glossy CMYK laser toner",
      ];

  const correctIndex = 0;
  const lessonScore = Math.round(((masteredCount / 3) * 70) + (submitted && selectedOpt === correctIndex ? 30 : 0));

  return (
    <div className={cn("ink-frame p-5 sm:p-6 space-y-6", className)} {...props}>
      {/* Lesson Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              <BookOpenIcon size={12} /> {vi ? "Bài học tương tác #04" : "Interactive Lesson #04"}
            </Badge>
            <Badge variant="wash">{vi ? "Mỹ Thuật & Giao Diện" : "Art & Craft Design"}</Badge>
          </div>
          <h3 className="ink-font-display text-2xl font-bold">
            {vi ? (
              <>
                Sắc Màu Tự Nhiên & <DoodleUnderline variant="wavy">Nghệ Thuật Tranh Khắc Gỗ</DoodleUnderline>
              </>
            ) : (
              <>
                Natural Pigments & <DoodleUnderline variant="wavy">Woodblock Craft</DoodleUnderline>
              </>
            )}
          </h3>
          <p className="max-w-2xl text-sm text-[var(--ink-muted)] leading-relaxed">
            {vi
              ? "Khám phá cách nghệ nhân làng Đông Hồ pha chế màu khoáng và cách chúng ta chuyển hóa thành thiết kế giao diện có hồn."
              : "Explore how Đông Hồ village artisans craft mineral pigments on giấy điệp and how those principles inspire warm illustrated interfaces."}
          </p>
        </div>
        <WoodblockSeal text={vi ? "HỌC\nVUI" : "EDU\nLAB"} size={58} />
      </div>

      <Progress
        value={lessonScore}
        label={vi ? "Tiến độ hoàn thành bài học" : "Lesson Mastery"}
        showValue
        fillStyle="wash"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Reading + Quiz */}
        <div className="space-y-4 lg:col-span-6">
          <div className="ink-surface p-4 space-y-3">
            <h4 className="ink-font-serif text-base font-semibold">
              {vi ? "1. Đọc nhanh & Ghi chú bên lề" : "1. Illustrated Field Note"}
            </h4>
            <p className="text-sm leading-relaxed text-[var(--ink-fg)]">
              {vi ? (
                <>
                  Khác với bề mặt trắng lạnh của màn hình số,{" "}
                  <HighlighterMark tone="butter">giấy điệp thủ công</HighlighterMark> giữ độ ấm dịu cho mắt
                  và làm nổi bật màu{" "}
                  <HighlighterMark tone="coral">đỏ son sỏi Thiên Thai</HighlighterMark> cùng{" "}
                  <HighlighterMark tone="mint">xanh lá chàm</HighlighterMark>.
                </>
              ) : (
                <>
                  Unlike sterile digital white,{" "}
                  <HighlighterMark tone="butter">handmade giấy điệp paper</HighlighterMark> rests gently on
                  the eye while letting{" "}
                  <HighlighterMark tone="coral">Thiên Thai vermilion</HighlighterMark> and{" "}
                  <HighlighterMark tone="mint">indigo leaf greens</HighlighterMark> sing clearly.
                </>
              )}
            </p>
            <MarginNote author={vi ? "Ghi chú của giảng viên" : "Instructor Marginalia"}>
              {vi
                ? "Mẹo nhớ: thử bấm chuyển chủ đề sang 'Khắc Gỗ Đông Hồ' trên thanh công cụ để thấy ngay bảng màu này!"
                : "Tip: switch the top theme bar to 'Đông Hồ Woodblock' to experience these pigments live!"}
            </MarginNote>
          </div>

          <div className="ink-surface p-4 space-y-3">
            <h4 className="ink-font-serif text-base font-semibold">
              {vi ? "2. Câu hỏi kiểm tra nhanh" : "2. Quick Knowledge Check"}
            </h4>
            <p className="text-sm text-[var(--ink-fg)]">
              {vi
                ? "Bộ màu truyền thống của tranh Đông Hồ được chiết xuất từ đâu?"
                : "Which natural materials produce the signature Đông Hồ palette?"}
            </p>
            <div className="space-y-2">
              {quizOptions.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedOpt(idx);
                      setSubmitted(false);
                      playSound("nib");
                    }}
                    className={cn(
                      "ink-interactive flex w-full items-start gap-2.5 border p-3 text-left text-sm [border-radius:var(--ink-radius-sm)]",
                      chosen
                        ? "border-[var(--ink-accent)] bg-[var(--ink-wash-a)] font-medium"
                        : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]",
                    )}
                  >
                    <span className="ink-font-mono mt-0.5 text-xs font-bold text-[var(--ink-accent)]">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            <Button
              variant="primary"
              size="sm"
              disabled={selectedOpt === null}
              onClick={() => {
                setSubmitted(true);
                playSound(selectedOpt === correctIndex ? "success" : "chalk");
              }}
            >
              <CheckIcon size={14} />
              {vi ? "Chấm bài ngay" : "Check Answer"}
            </Button>

            {submitted ? (
              <Alert
                variant={selectedOpt === correctIndex ? "success" : "warning"}
                title={
                  selectedOpt === correctIndex
                    ? vi ? "Chính xác tuyệt đối!" : "Spot on!"
                    : vi ? "Thử lại nhé!" : "Almost — try again!"
                }
              >
                {selectedOpt === correctIndex
                  ? vi
                    ? "Mọi sắc tố truyền thống đều từ khoáng chất và thảo mộc tự nhiên Việt Nam."
                    : "All traditional Đông Hồ pigments come from Vietnamese botanicals and earth minerals."
                  : vi
                    ? "Gợi ý: hãy nhớ tới lá tre, sỏi son, hoa hoè và lá chàm."
                    : "Hint: think bamboo charcoal, red mountain ochre, pagoda-tree flowers, and indigo leaves."}
              </Alert>
            ) : null}
          </div>
        </div>

        {/* Interactive Flashcard Deck */}
        <div className="space-y-3 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h4 className="ink-font-serif text-base font-semibold flex items-center gap-1.5">
              <SparkleIcon size={16} className="text-[var(--ink-accent)]" />
              {vi ? "3. Bộ thẻ lật ghi nhớ (Flashcards)" : "3. Tactile Study Flashcards"}
            </h4>
          </div>
          <FlashcardDeck
            cards={vi ? CARDS_VI : CARDS_EN}
            onMasteryChange={(ids) => setMasteredCount(ids.length)}
            labels={
              vi
                ? {
                    tapToFlip: "Chạm thẻ để lật mặt sau",
                    reviewAgain: "Ôn lại sau",
                    mastered: "Đã thuộc!",
                    masteryProgress: `Đã nắm vững ${masteredCount} / 3 thẻ`,
                    completedTitle: "Xuất sắc! Bạn đã thuộc hết bộ thẻ!",
                    restart: "Luyện tập lại",
                  }
                : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}

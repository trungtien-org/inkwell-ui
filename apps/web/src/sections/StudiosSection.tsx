import {
  SealCrafterStudio,
  SketchCanvasStudio,
  WatercolorGalleryStudio,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export function StudiosSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h2 className="ink-font-display text-3xl font-bold">
          {vi ? "3 Xưởng Sáng Tạo Tương Tác Trực Tiếp" : "3 Interactive Signature Art Studios"}
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Trải nghiệm vẽ tay, điều khiển tranh màu nước động và tự khắc dấu triện mộc bản xuất SVG."
            : "Sketch mindmaps & freehand ink, tune living procedural canvases, and carve custom woodblock seals with instant SVG export."}
        </p>
      </div>

      <SketchCanvasStudio locale={locale} />
      <WatercolorGalleryStudio locale={locale} />
      <SealCrafterStudio locale={locale} />
    </div>
  );
}

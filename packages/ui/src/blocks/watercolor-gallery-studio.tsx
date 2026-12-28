/**
 * @registry name="watercolor-gallery-studio" type="block" title="WatercolorGalleryStudio" description="Signature Studio #2: Interactive procedural Watercolor & Dong Ho Woodblock scene gallery with wind, petal density, and live atmosphere controls." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Slider } from "../components/slider";
import { Switch } from "../components/switch";
import { cn } from "../lib/cn";
import { LivingBotanicalCanvas, type BotanicalScene } from "./living-botanical-canvas";

export interface WatercolorGalleryStudioProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

const SCENES: { id: BotanicalScene; en: string; vi: string; noteEn: string; noteVi: string }[] = [
  {
    id: "lotus",
    en: "Đông Hồ Lotus Pond",
    vi: "Hồ Sen Giấy Điệp",
    noteEn: "Mineral vermilion sun, carved lotus outlines & golden pollen shimmer.",
    noteVi: "Mặt trời đỏ son, nét khắc hoa sen mộc bản và nhũ điệp bay nhẹ.",
  },
  {
    id: "bamboo",
    en: "Sumi-e Bamboo Rain",
    vi: "Trúc Mưa Mực Tàu",
    noteEn: "Calligraphic bamboo stalks bending in diagonal iron-gall rain.",
    noteVi: "Khóm trúc mực tàu nghiêng mình trong cơn mưa chéo mảnh.",
  },
  {
    id: "blossom",
    en: "Watercolor Spring Branch",
    vi: "Cành Đào Màu Nước",
    noteEn: "Wet-on-dry pigment washes with drifting translucent blossom petals.",
    noteVi: "Lớp loang màu nước trên giấy lạnh cùng cánh hoa bay trong gió xuân.",
  },
  {
    id: "starry-chalk",
    en: "Chalkboard Starry Night",
    vi: "Đêm Sao Bảng Phấn",
    noteEn: "Pastel chalk constellations, crescent moon & drifting fireflies.",
    noteVi: "Chòm sao vẽ phấn trắng, trăng lưỡi liềm vàng và đom đóm lấp lánh.",
  },
];

export function WatercolorGalleryStudio({
  locale = "en",
  className,
  ...props
}: WatercolorGalleryStudioProps) {
  const vi = locale === "vi";
  const [scene, setScene] = React.useState<BotanicalScene>("lotus");
  const [wind, setWind] = React.useState(1.1);
  const [density, setDensity] = React.useState(26);
  const [animate, setAnimate] = React.useState(true);

  const meta = SCENES.find((s) => s.id === scene) ?? SCENES[0];

  return (
    <div className={cn("ink-frame p-5 space-y-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="ink-font-display text-xl font-semibold">
            {vi ? "Phòng Tranh Màu Nước & Khắc Gỗ Động" : "Watercolor & Woodblock Scene Gallery"}
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Bốn bức họa procedural bằng Canvas thuần, tự đóng băng khi cuộn khuất màn hình."
              : "Four procedural zero-asset Canvas paintings that auto-freeze off-screen and respect reduced motion."}
          </p>
        </div>
        <Badge variant="accent">{vi ? "Xưởng #2" : "Studio #2"}</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {SCENES.map((s) => (
          <Button
            key={s.id}
            size="sm"
            variant={scene === s.id ? "primary" : "outline"}
            onClick={() => setScene(s.id)}
          >
            {vi ? s.vi : s.en}
          </Button>
        ))}
      </div>

      <LivingBotanicalCanvas
        scene={scene}
        height={280}
        wind={wind}
        density={density}
        animate={animate}
        caption={vi ? `${meta.vi} — ${meta.noteVi}` : `${meta.en} — ${meta.noteEn}`}
      />

      <div className="grid grid-cols-1 gap-4 rounded-lg border border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] p-4 sm:grid-cols-3">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>{vi ? "Sức gió" : "Wind Breeze"}</span>
            <span className="ink-font-mono">{wind.toFixed(1)}x</span>
          </div>
          <Slider
            value={wind}
            min={0.2}
            max={2.4}
            step={0.1}
            onValueChange={(v) => setWind(typeof v === "number" ? v : v[0])}
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>{vi ? "Mật độ hạt / mưa" : "Petal / Rain Density"}</span>
            <span className="ink-font-mono">{density}</span>
          </div>
          <Slider
            value={density}
            min={10}
            max={50}
            step={2}
            onValueChange={(v) => setDensity(typeof v === "number" ? v : v[0])}
          />
        </div>

        <div className="flex items-center sm:justify-end">
          <Switch
            checked={animate}
            onCheckedChange={setAnimate}
            label={vi ? "Chuyển động sống động" : "Live Motion"}
          />
        </div>
      </div>
    </div>
  );
}

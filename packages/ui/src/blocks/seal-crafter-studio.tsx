/**
 * @registry name="seal-crafter-studio" type="block" title="SealCrafterStudio" description="Signature Studio #3: Personal Dong Ho & East Asian carved woodblock seal crafter with live paper stamping and SVG download." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { Label } from "../components/label";
import { Switch } from "../components/switch";
import { DownloadIcon, SealStampIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import {
  WoodblockSeal,
  type WoodblockSealShape,
  type WoodblockSealStyle,
} from "./woodblock-seal";

export interface SealCrafterStudioProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

const SEAL_PRESETS = [
  { text: "ĐÔNG\nHỒ", label: "Đông Hồ" },
  { text: "AN\nNHIÊN", label: "An Nhiên" },
  { text: "MỰC\nTÀU", label: "Mực Tàu" },
  { text: "INK\nWELL", label: "Inkwell" },
  { text: "SEN\nVIỆT", label: "Sen Việt" },
];

const SEAL_INKS = [
  { name: "Cinnabar Vermilion", value: "#c03221" },
  { name: "Imperial Carmine", value: "#9e2323" },
  { name: "Indigo Leaf", value: "#234e52" },
  { name: "Bamboo Charcoal", value: "#1e1a16" },
  { name: "Pagoda Ochre", value: "#b57a17" },
];

export function SealCrafterStudio({ locale = "en", className, ...props }: SealCrafterStudioProps) {
  const { playSound } = useInkwell();
  const previewRef = React.useRef<HTMLDivElement>(null);
  const vi = locale === "vi";

  const [text, setText] = React.useState("ĐÔNG\nHỒ");
  const [caption, setCaption] = React.useState(vi ? "Ấn bản thủ công · 2026" : "Hand-carved · 2026");
  const [shape, setShape] = React.useState<WoodblockSealShape>("square");
  const [carveStyle, setCarveStyle] = React.useState<WoodblockSealStyle>("yin");
  const [color, setColor] = React.useState("#c03221");
  const [distressed, setDistressed] = React.useState(true);
  const [stamped, setStamped] = React.useState(false);

  const triggerStamp = () => {
    playSound("stamp");
    setStamped(true);
    window.setTimeout(() => setStamped(false), 380);
  };

  const downloadSvg = () => {
    const svg = previewRef.current?.querySelector("svg");
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inkwell-woodblock-seal.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    playSound("success");
  };

  return (
    <div className={cn("ink-frame p-5 space-y-5", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="ink-font-display text-xl font-semibold">
            {vi ? "Xưởng Khắc Triện & Con Dấu Mộc Bản" : "Personal Woodblock Seal Crafter"}
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Tự khắc dấu triện tiếng Việt hoặc monogram cá nhân với vân mực giấy điệp và tải SVG."
              : "Carve a custom Vietnamese or monogram chop seal with mineral cinnabar ink and export crisp SVG."}
          </p>
        </div>
        <Badge variant="seal">{vi ? "Xưởng #3" : "Studio #3"}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap gap-1.5">
            {SEAL_PRESETS.map((p) => (
              <Button
                key={p.label}
                size="sm"
                variant={text === p.text ? "primary" : "outline"}
                onClick={() => {
                  setText(p.text);
                  triggerStamp();
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>{vi ? "Chữ khắc (dùng dấu cách tách 2 dòng)" : "Seal Inscription"}</Label>
              <Input
                value={text.replace("\n", " ")}
                onChange={(e) => setText(e.target.value)}
                maxLength={14}
              />
            </div>
            <div className="space-y-1.5">
              <Label>{vi ? "Chú thích nhỏ" : "Caption"}</Label>
              <Input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={28} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              {vi ? "Dáng triện:" : "Shape:"}
            </span>
            {(["square", "circle", "oval", "gourd"] as const).map((s) => (
              <Button
                key={s}
                size="sm"
                variant={shape === s ? "secondary" : "outline"}
                onClick={() => {
                  setShape(s);
                  triggerStamp();
                }}
              >
                {s}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant={carveStyle === "yin" ? "seal" : "outline"}
                onClick={() => {
                  setCarveStyle("yin");
                  triggerStamp();
                }}
              >
                {vi ? "Khắc chìm (Âm)" : "Carved (Yin)"}
              </Button>
              <Button
                size="sm"
                variant={carveStyle === "yang" ? "seal" : "outline"}
                onClick={() => {
                  setCarveStyle("yang");
                  triggerStamp();
                }}
              >
                {vi ? "Khắc nổi (Dương)" : "Relief (Yang)"}
              </Button>
            </div>

            <div className="flex items-center gap-1.5">
              {SEAL_INKS.map((ink) => (
                <button
                  key={ink.value}
                  type="button"
                  title={ink.name}
                  aria-label={ink.name}
                  onClick={() => setColor(ink.value)}
                  className={cn(
                    "h-6 w-6 cursor-pointer rounded-full border-2",
                    color === ink.value ? "scale-115 border-[var(--ink-fg)]" : "border-transparent",
                  )}
                  style={{ backgroundColor: ink.value }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Switch
              checked={distressed}
              onCheckedChange={setDistressed}
              label={vi ? "Hiệu ứng vân gỗ mộc bản" : "Woodblock ink distress"}
            />
            <div className="flex items-center gap-2">
              <Button size="sm" variant="seal" onClick={triggerStamp}>
                <SealStampIcon size={15} />
                {vi ? "Đóng dấu thử" : "Stamp Now"}
              </Button>
              <Button size="sm" variant="outline" onClick={downloadSvg}>
                <DownloadIcon size={15} />
                SVG
              </Button>
            </div>
          </div>
        </div>

        {/* Giay diep live preview sheet */}
        <div className="lg:col-span-5">
          <div
            ref={previewRef}
            className="ink-inset ink-wash flex min-h-[250px] flex-col items-center justify-center gap-4 p-6 text-center"
          >
            <p className="ink-font-serif text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              {vi ? "Giấy Dó Phủ Điệp · Bản In Thử" : "Giấy Điệp Proof Sheet"}
            </p>
            <div className={cn("transition-transform duration-200", stamped && "scale-92")}>
              <WoodblockSeal
                text={text}
                caption={caption}
                shape={shape}
                carveStyle={carveStyle}
                color={color}
                distressed={distressed}
                size={112}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

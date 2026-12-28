/**
 * @registry name="template-travel-journal" type="block" title="TemplateTravelJournal" description="Full-App Template #2: Illustrated Travel & Story Journal with WatercolorWashCard diary entries, WoodblockSeal passport stamps, live scene header, and interactive note composer." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { Textarea } from "../components/textarea";
import { PlusIcon, SparkleIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { LivingBotanicalCanvas } from "./living-botanical-canvas";
import { WatercolorWashCard, type WatercolorPalette } from "./watercolor-wash-card";
import { WoodblockSeal } from "./woodblock-seal";

interface JournalEntry {
  id: string;
  place: string;
  date: string;
  seal: string;
  palette: WatercolorPalette;
  excerpt: string;
  tags: string[];
}

const INITIAL_EN: JournalEntry[] = [
  {
    id: "hanoi",
    place: "West Lake, Hà Nội",
    date: "Oct 14 · Misty Morning",
    seal: "HÀ\nNỘI",
    palette: "dongho",
    excerpt:
      "Sketched the last autumn lotus blooms by Trấn Quốc pagoda while sipping lotus-scented green tea. Soft mica sunlight over the ripples.",
    tags: ["Lotus", "Tea"],
  },
  {
    id: "hoian",
    place: "Hội An Ancient Town",
    date: "Oct 19 · Golden Hour",
    seal: "HỘI\nAN",
    palette: "sunset",
    excerpt:
      "Ochre plaster walls glowed warm under paper lanterns along Thu Bồn river. Painted a quick wet-on-wet wash before evening drizzle arrived.",
    tags: ["Lanterns", "Watercolor"],
  },
  {
    id: "kyoto",
    place: "Arashiyama Bamboo Grove",
    date: "Nov 02 · Quiet Rain",
    seal: "TRÚC\nMƯA",
    palette: "botanical",
    excerpt:
      "Captured swaying stalks in sumi-e ink on cold-press cotton sketchbook paper. Raindrops speckled the margin into natural ink blossoms.",
    tags: ["Bamboo", "Sumi-e"],
  },
];

const INITIAL_VI: JournalEntry[] = [
  {
    id: "hanoi",
    place: "Hồ Tây, Hà Nội",
    date: "14 Thg 10 · Sáng sương thu",
    seal: "HÀ\nNỘI",
    palette: "dongho",
    excerpt:
      "Ký họa những bông sen cuối mùa bên chùa Trấn Quốc giữa hương trà sen ấm áp. Nắng thu dát vàng trên mặt nước như ánh giấy điệp.",
    tags: ["Sen Thu", "Trà Đạo"],
  },
  {
    id: "hoian",
    place: "Phố Cổ Hội An",
    date: "19 Thg 10 · Chiều hoàng hôn",
    seal: "HỘI\nAN",
    palette: "sunset",
    excerpt:
      "Tường vàng cổ kính bừng sáng dưới ánh đèn lồng bên sông Thu Bồn. Pha nhanh một lớp màu nước loang ấm trước khi cơn mưa bụi ghé qua.",
    tags: ["Phố Cổ", "Màu Nước"],
  },
  {
    id: "kyoto",
    place: "Rừng Trúc Arashiyama",
    date: "02 Thg 11 · Mưa lất phất",
    seal: "TRÚC\nMƯA",
    palette: "botanical",
    excerpt:
      "Phóng bút mực tàu vẽ khóm trúc nghiêng mình trong mưa trên sổ giấy bông. Vài giọt mưa rơi xuống lề sổ tạo nên vết loang thật tình cờ.",
    tags: ["Trúc Mưa", "Mực Tàu"],
  },
];

export interface TemplateTravelJournalProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

export function TemplateTravelJournal({
  locale = "en",
  className,
  ...props
}: TemplateTravelJournalProps) {
  const vi = locale === "vi";
  const { playSound } = useInkwell();
  const [entries, setEntries] = React.useState<JournalEntry[]>(vi ? INITIAL_VI : INITIAL_EN);
  const [place, setPlace] = React.useState("");
  const [note, setNote] = React.useState("");

  React.useEffect(() => {
    setEntries(vi ? INITIAL_VI : INITIAL_EN);
  }, [vi]);

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!place.trim() || !note.trim()) return;
    const words = place.trim().toUpperCase().split(/\s+/);
    const seal = words.length >= 2 ? `${words[0].slice(0, 4)}\n${words[1].slice(0, 4)}` : words[0].slice(0, 4);
    const palettes: WatercolorPalette[] = ["meadow", "indigo", "dongho", "sunset", "botanical"];
    setEntries((prev) => [
      {
        id: `entry-${Date.now()}`,
        place: place.trim(),
        date: vi ? "Hôm nay · Ký họa mới" : "Today · Fresh Sketch",
        seal,
        palette: palettes[prev.length % palettes.length],
        excerpt: note.trim(),
        tags: [vi ? "Nhật Ký" : "Field Note"],
      },
      ...prev,
    ]);
    setPlace("");
    setNote("");
    playSound("stamp");
  };

  return (
    <div className={cn("ink-frame p-5 sm:p-6 space-y-6", className)} {...props}>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-7">
          <Badge variant="wash">
            <SparkleIcon size={12} /> {vi ? "Nhật Ký Du Hý Minh Họa" : "Illustrated Travel Journal"}
          </Badge>
          <h3 className="ink-font-serif text-2xl font-bold leading-snug">
            {vi ? "Sổ Ký Họa Hành Trình Phương Đông" : "Watercolor Wanderer's Field Diary"}
          </h3>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {vi
              ? "Lưu lại từng chặng đường bằng thẻ loang màu nước, con dấu mộc bản địa danh và tranh phong cảnh động."
              : "Chronicle journeys with cold-press watercolor cards, hand-stamped woodblock passport seals, and procedural scenery."}
          </p>
          <form onSubmit={addEntry} className="ink-surface mt-3 p-4 space-y-2.5">
            <div className="ink-font-hand text-sm font-semibold text-[var(--ink-accent)]">
              {vi ? "Ghi nhanh một trang nhật ký mới" : "Pin a new sketch entry"}
            </div>
            <Input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder={vi ? "Địa danh (VD: Đà Lạt sương sớm)" : "Place (e.g. Đà Lạt Pine Hills)"}
            />
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              ruled
              rows={2}
              className="min-h-[68px]"
              placeholder={vi ? "Cảm xúc, sắc màu, mùi hương..." : "Light, pigment notes, memories..."}
            />
            <Button type="submit" size="sm" variant="primary" disabled={!place.trim() || !note.trim()}>
              <PlusIcon size={14} />
              {vi ? "Đóng dấu & Lưu trang" : "Stamp & Save Entry"}
            </Button>
          </form>
        </div>

        <div className="lg:col-span-5">
          <LivingBotanicalCanvas
            scene="blossom"
            height={265}
            caption={vi ? "Bìa sổ ký họa · Cành hoa mùa xuân" : "Journal Cover · Spring Blossom Wash"}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {entries.map((entry) => (
          <WatercolorWashCard
            key={entry.id}
            palette={entry.palette}
            title={entry.place}
            subtitle={entry.date}
          >
            <p className="text-sm leading-relaxed text-[var(--ink-fg)]">{entry.excerpt}</p>
            <div className="mt-4 flex items-end justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {entry.tags.map((t) => (
                  <Badge key={t} variant="default">
                    {t}
                  </Badge>
                ))}
              </div>
              <WoodblockSeal text={entry.seal} size={46} />
            </div>
          </WatercolorWashCard>
        ))}
      </div>
    </div>
  );
}

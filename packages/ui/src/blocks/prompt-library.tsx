/**
 * @registry name="prompt-library" type="block" title="PromptLibrary" description="Searchable sketchbook prompt notebook with watercolor category filters, favorite stars, and one-click prompt copying." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { SearchInput } from "../components/form-field";
import { CheckIcon, CopyIcon, StarIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface PromptItem {
  id: string;
  title: string;
  category: string;
  prompt: string;
  favorite?: boolean;
}

export interface PromptLibraryProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: PromptItem[];
}

const DEFAULT_PROMPTS: PromptItem[] = [
  {
    id: "p1",
    title: "Đông Hồ Editorial Hero",
    category: "Design",
    prompt: "Build a bilingual Vietnamese hero using InkwellProvider theme='woodblock', SketchBox fillStyle='wash', and WoodblockSeal.",
    favorite: true,
  },
  {
    id: "p2",
    title: "Watercolor Analytics Dashboard",
    category: "Data",
    prompt: "Compose StatBar, SketchChart variant='area', UptimeHeatmap, and DataTable on cold-press watercolor theme.",
  },
  {
    id: "p3",
    title: "Chalkboard EdTech Lesson",
    category: "Education",
    prompt: "Create an interactive FlashcardDeck + Questionnaire + FocusTimer using chalk dark mode for classroom lessons.",
  },
];

export function PromptLibrary({
  items: initialItems = DEFAULT_PROMPTS,
  className,
  ...props
}: PromptLibraryProps) {
  const { playSound } = useInkwell();
  const [items, setItems] = React.useState(initialItems);
  const [query, setQuery] = React.useState("");
  const [cat, setCat] = React.useState("All");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );

  const filtered = items.filter((item) => {
    if (cat !== "All" && item.category !== cat) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.prompt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const copyPrompt = async (item: PromptItem) => {
    playSound("stamp");
    try {
      await navigator.clipboard?.writeText(item.prompt);
    } catch {
      // ignore
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const toggleFav = (id: string) => {
    playSound("pen");
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)));
  };

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "cursor-pointer border px-2.5 py-0.5 text-xs font-medium [border-radius:var(--ink-radius-pill)]",
                cat === c
                  ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                  : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search prompts..."
          className="h-8 w-full sm:w-52"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {filtered.map((item) => (
          <div key={item.id} className="ink-surface flex flex-col justify-between gap-2.5 p-3">
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <span className="ink-font-display text-sm font-bold leading-snug">{item.title}</span>
                <button
                  type="button"
                  aria-label="Toggle favorite"
                  onClick={() => toggleFav(item.id)}
                  className={cn(
                    "cursor-pointer",
                    item.favorite ? "text-[var(--ink-warning)]" : "text-[var(--ink-muted)]",
                  )}
                >
                  <StarIcon size={14} />
                </button>
              </div>
              <Badge variant="wash" className="py-0 text-[11px]">
                {item.category}
              </Badge>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{item.prompt}</p>
            </div>

            <Button size="sm" variant="outline" onClick={() => copyPrompt(item)} className="w-full">
              {copiedId === item.id ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
              {copiedId === item.id ? "Copied Prompt!" : "Copy Prompt"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

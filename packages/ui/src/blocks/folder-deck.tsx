/**
 * @registry name="folder-deck" type="block" title="FolderDeck" description="Paperclip-bound interactive manuscript folder stack that fans open on selection to reveal archive sheets and tags." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { FolderIcon, PaperclipIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface FolderManuscript {
  id: string;
  title: string;
  sheetCount: number;
  tag: string;
  excerpt: string;
}

export interface FolderDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  folders?: FolderManuscript[];
}

const DEFAULT_FOLDERS: FolderManuscript[] = [
  {
    id: "f1",
    title: "Đông Hồ Woodblock Proofs",
    sheetCount: 14,
    tag: "Heritage",
    excerpt: "Original carvings, giấy điệp swatches, and Thiên Thai cinnabar seal notes.",
  },
  {
    id: "f2",
    title: "Cold-Press Botanical Studies",
    sheetCount: 9,
    tag: "Watercolor",
    excerpt: "Wet-on-wet lotus leaves, indigo mountain washes, and raindrop gradients.",
  },
  {
    id: "f3",
    title: "Architectural Draft Elevations",
    sheetCount: 18,
    tag: "Draft",
    excerpt: "2B graphite section cuts with corner overshoot guidelines and grid notes.",
  },
];

export function FolderDeck({
  folders = DEFAULT_FOLDERS,
  className,
  ...props
}: FolderDeckProps) {
  const { playSound } = useInkwell();
  const [activeId, setActiveId] = React.useState(folders[0]?.id ?? "");

  return (
    <div className={cn("space-y-2.5", className)} {...props}>
      {folders.map((folder, i) => {
        const open = folder.id === activeId;
        return (
          <div
            key={folder.id}
            onClick={() => {
              playSound("page");
              setActiveId(folder.id);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId(folder.id);
              }
            }}
            className={cn(
              "ink-frame cursor-pointer p-3.5 transition-all",
              open ? "ink-wash -translate-y-0.5 border-[var(--ink-accent)]" : "opacity-90 hover:opacity-100",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FolderIcon
                  size={17}
                  className={open ? "text-[var(--ink-accent)]" : "text-[var(--ink-muted)]"}
                />
                <span className="ink-font-display text-sm font-bold">{folder.title}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge variant={open ? "seal" : "wash"} className="py-0 text-[10px]">
                  {folder.tag}
                </Badge>
                <span className="ink-font-mono inline-flex items-center gap-0.5 text-[11px] text-[var(--ink-muted)]">
                  <PaperclipIcon size={11} />
                  {folder.sheetCount}
                </span>
              </div>
            </div>

            {open ? (
              <p className="mt-2.5 border-t border-dashed border-[var(--ink-border-subtle)] pt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                #{i + 1} · {folder.excerpt}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

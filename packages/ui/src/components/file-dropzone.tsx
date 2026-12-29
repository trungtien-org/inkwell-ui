/**
 * @registry name="file-dropzone" type="ui" title="FileDropzone" description="Hand-drawn dashed SVG artwork & file dropzone with drag states, size/format validation, file chips, and removal." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon, PaperclipIcon, UploadIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { Badge } from "./badge";

export interface DroppedFileItem {
  id: string;
  name: string;
  size: number;
  type: string;
}

export interface FileDropzoneProps {
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  initialFiles?: DroppedFileItem[];
  onFilesChange?: (files: DroppedFileItem[]) => void;
  title?: string;
  hint?: string;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileDropzone({
  accept = "image/*,.svg,.pdf,.json",
  maxSizeMb = 10,
  multiple = true,
  initialFiles = [],
  onFilesChange,
  title = "Drop sketches, SVG, or reference sheets here",
  hint = "Supports PNG, SVG, PDF up to 10 MB",
  className,
}: FileDropzoneProps) {
  const { playSound } = useInkwell();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<DroppedFileItem[]>(initialFiles);
  const [error, setError] = React.useState<string | null>(null);

  const acceptFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    setError(null);
    const maxBytes = maxSizeMb * 1024 * 1024;
    const next: DroppedFileItem[] = [];

    for (const file of Array.from(list)) {
      if (file.size > maxBytes) {
        setError(`"${file.name}" exceeds ${maxSizeMb} MB limit.`);
        continue;
      }
      next.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
      });
    }

    if (next.length > 0) {
      playSound("page");
      const updated = multiple ? [...files, ...next] : next.slice(0, 1);
      setFiles(updated);
      onFilesChange?.(updated);
    }
  };

  const removeFile = (id: string) => {
    playSound();
    const updated = files.filter((f) => f.id !== id);
    setFiles(updated);
    onFilesChange?.(updated);
  };

  const openPicker = () => inputRef.current?.click();
  const handleDropzoneKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={handleDropzoneKeyDown}
        onClick={openPicker}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          acceptFiles(e.dataTransfer.files);
        }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed p-6 text-center transition-[transform,border-color,background-color] [border-radius:var(--ink-radius-md)]",
          dragging
            ? "ink-wash border-[var(--ink-accent)] bg-[var(--ink-wash-a)] scale-[1.01]"
            : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] hover:border-[var(--ink-border)] hover:bg-[var(--ink-surface-alt)]",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => acceptFiles(e.target.files)}
        />
        <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-wash-c)] text-[var(--ink-accent)] [border-radius:var(--ink-radius-sm)]">
          <UploadIcon size={20} />
        </span>
        <div className="ink-font-display text-sm font-semibold text-[var(--ink-fg)]">{title}</div>
        <div className="text-xs text-[var(--ink-muted)]">{hint}</div>
      </div>

      {error ? (
        <p className="text-xs font-medium text-[var(--ink-danger)]" role="alert">
          {error}
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="space-y-1.5">
          {files.map((file) => (
            <li
              key={file.id}
              className="ink-surface flex items-center justify-between gap-2 px-3 py-2 text-xs"
            >
              <span className="flex min-w-0 items-center gap-2">
                <PaperclipIcon size={14} className="shrink-0 text-[var(--ink-accent)]" />
                <span className="truncate font-medium">{file.name}</span>
                <Badge variant="wash" className="py-0 text-[11px]">
                  {formatBytes(file.size)}
                </Badge>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(file.id)}
                className="cursor-pointer p-1 text-[var(--ink-muted)] hover:text-[var(--ink-danger)]"
              >
                <CloseIcon size={13} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

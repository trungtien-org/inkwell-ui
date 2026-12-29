/**
 * @registry name="full-chat" type="block" title="FullChat" description="Multi-channel hand-drawn chat workspace with comic/ink speech bubbles, channel switcher, live message composer, and quick prompts." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { MessageIcon, SendIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface ChatMessage {
  id: string;
  sender: string;
  mine?: boolean;
  text: string;
  time: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  unread?: number;
  messages: ChatMessage[];
}

export interface FullChatProps extends React.HTMLAttributes<HTMLDivElement> {
  channels?: ChatChannel[];
}

const DEFAULT_CHANNELS: ChatChannel[] = [
  {
    id: "atelier",
    name: "#dong-ho-atelier",
    unread: 2,
    messages: [
      { id: "m1", sender: "Minh Khuê", text: "Vừa thử bộ lọc màu nước trên nền giấy điệp, viền loang rất dịu!", time: "09:12" },
      { id: "m2", sender: "You", mine: true, text: "Tuyệt vời! Để mình đóng triện đỏ Thiên Thai lên góc phải nhé.", time: "09:14" },
    ],
  },
  {
    id: "muse",
    name: "#ai-muse",
    messages: [
      { id: "m3", sender: "Inkwell Muse", text: "Need a fresh hand-drawn layout? Try pairing SketchBox + WatercolorWashCard.", time: "08:50" },
    ],
  },
];

export function FullChat({
  channels: initialChannels = DEFAULT_CHANNELS,
  className,
  ...props
}: FullChatProps) {
  const { playSound } = useInkwell();
  const [channels, setChannels] = React.useState<ChatChannel[]>(initialChannels);
  const [activeId, setActiveId] = React.useState(initialChannels[0]?.id ?? "");
  const [draft, setDraft] = React.useState("");

  const active = channels.find((c) => c.id === activeId) ?? channels[0];

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !active) return;
    playSound("pen");
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === active.id
          ? {
              ...ch,
              unread: 0,
              messages: [
                ...ch.messages,
                { id: `msg-${Date.now()}`, sender: "You", mine: true, text, time },
              ],
            }
          : ch,
      ),
    );
    setDraft("");
  };

  return (
    <div
      className={cn(
        "ink-frame grid min-h-[310px] grid-cols-1 overflow-hidden md:grid-cols-12",
        className,
      )}
      {...props}
    >
      {/* Sidebar */}
      <aside className="border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] p-3 md:col-span-4 md:border-b-0 md:border-r">
        <div className="ink-font-display mb-2.5 flex items-center gap-1.5 text-sm font-bold">
          <MessageIcon size={15} className="text-[var(--ink-accent)]" />
          <span>Sketch Channels</span>
        </div>
        <div className="space-y-1">
          {channels.map((ch) => {
            const selected = ch.id === active?.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  playSound("page");
                  setActiveId(ch.id);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between px-2.5 py-1.5 text-left text-xs font-medium [border-radius:var(--ink-radius-sm)]",
                  selected
                    ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                    : "text-[var(--ink-fg)] hover:bg-[var(--ink-paper-tint)]",
                )}
              >
                <span className="truncate">{ch.name}</span>
                {ch.unread && !selected ? (
                  <Badge variant="seal" className="py-0 text-[11px]">
                    {ch.unread}
                  </Badge>
                ) : null}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Transcript + Composer */}
      <div className="flex flex-col justify-between p-3.5 md:col-span-8">
        <div className="mb-3 space-y-2.5 overflow-y-auto pr-1" style={{ maxHeight: 220 }}>
          {active?.messages.map((m) => (
            <div
              key={m.id}
              className={cn("flex flex-col", m.mine ? "items-end" : "items-start")}
            >
              <div className="mb-0.5 flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)]">
                <span className="ink-font-hand font-semibold">{m.sender}</span>
                <span>·</span>
                <span className="ink-font-mono">{m.time}</span>
              </div>
              <div
                className={cn(
                  "max-w-[85%] border-[length:var(--ink-stroke-width)] px-3 py-2 text-xs leading-relaxed [border-radius:var(--ink-radius-md)]",
                  m.mine
                    ? "border-[var(--ink-border)] bg-[var(--ink-wash-a)] text-[var(--ink-fg)]"
                    : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-fg)]",
                )}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-2.5">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Write in ${active?.name ?? "chat"}...`}
            className="h-9"
          />
          <Button type="submit" size="sm" variant="primary" aria-label="Send message">
            <SendIcon size={14} />
            Send
          </Button>
        </form>
      </div>
    </div>
  );
}

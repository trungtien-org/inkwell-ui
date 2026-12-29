import { Badge, Button, Sketch404 } from "inkwell-ui";
import type { Locale } from "../i18n";

export function NotFoundPage({
  pathname,
  locale,
  onNavigate,
}: {
  pathname: string;
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const vi = locale === "vi";

  return (
    <div className="mx-auto max-w-2xl space-y-5 py-6">
      <div className="space-y-2 text-center">
        <Badge variant="seal">HTTP 404</Badge>
        <h1 className="ink-font-display text-3xl font-bold text-[var(--ink-fg)]">
          {vi ? "Trang Phác Thảo Chưa Được Vẽ" : "Uninked Sketchbook Page"}
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? `Không tìm thấy đường dẫn "${pathname}" trong sổ phác thảo Inkwell UI.`
            : `We couldn't locate "${pathname}" in the Inkwell UI sketchbook.`}
        </p>
      </div>
      <Sketch404 onGoHome={() => onNavigate("/")} />
      <div className="flex flex-wrap justify-center gap-2.5">
        <Button variant="primary" size="sm" onClick={() => onNavigate("/")}>
          {vi ? "Về Trang Chủ" : "Back to Overview"}
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate("/components")}>
          {vi ? "Xem 54 Component" : "Browse Components"}
        </Button>
        <Button variant="wash" size="sm" onClick={() => onNavigate("/blocks")}>
          {vi ? "Xem 47 Khối Minh Họa" : "Browse Blocks"}
        </Button>
      </div>
    </div>
  );
}

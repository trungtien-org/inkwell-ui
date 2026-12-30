import {
  Badge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TemplateBrainstormWorkspace,
  TemplateEdTechLesson,
  TemplateSumiDevStudio,
  TemplateTravelJournal,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export function TemplatesSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="ink-font-display text-3xl font-bold">
            {vi ? "4 Mẫu Ứng Dụng Tương Tác Hoàn Chỉnh" : "4 Interactive Full-App Templates"}
          </h1>
          <Badge variant="seal">{vi ? "Mới: Sumi Dev Studio" : "New: Sumi Dev Studio"}</Badge>
        </div>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Mỗi mẫu hoạt động hoàn chỉnh, đổi chất liệu trực tiếp qua thanh chủ đề và hỗ trợ song ngữ EN/VI — bao gồm Xưởng Mã Thủy Mặc lấy cảm hứng từ Sumi."
            : "Complete interactive application templates — switch art mediums live to see entire products transform, including the new Sumi-inspired Ink Dev Studio."}
        </p>
      </div>

      <Tabs defaultValue="sumi">
        <TabsList className="w-fit max-w-full overflow-x-auto">
          <TabsTrigger value="sumi">
            {vi ? "1. Xưởng Mã Thủy Mặc (Sumi Dev)" : "1. Sumi Ink Dev Studio"}
          </TabsTrigger>
          <TabsTrigger value="edtech">
            {vi ? "2. Bài Học & Quiz EdTech" : "2. EdTech Lesson & Quiz"}
          </TabsTrigger>
          <TabsTrigger value="journal">
            {vi ? "3. Nhật Ký Du Hý Minh Họa" : "3. Illustrated Travel Journal"}
          </TabsTrigger>
          <TabsTrigger value="brainstorm">
            {vi ? "4. Sơ Đồ Tư Duy & AI Muse" : "4. Mindmap & AI Brainstorm"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sumi">
          <TemplateSumiDevStudio locale={locale} />
        </TabsContent>
        <TabsContent value="edtech">
          <TemplateEdTechLesson locale={locale} />
        </TabsContent>
        <TabsContent value="journal">
          <TemplateTravelJournal locale={locale} />
        </TabsContent>
        <TabsContent value="brainstorm">
          <TemplateBrainstormWorkspace locale={locale} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

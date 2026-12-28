import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TemplateBrainstormWorkspace,
  TemplateEdTechLesson,
  TemplateTravelJournal,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export function TemplatesSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="ink-font-display text-3xl font-bold">
          {vi ? "3 Mẫu Ứng Dụng Tương Tác Hoàn Chỉnh" : "3 Interactive Full-App Templates"}
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Mỗi mẫu hoạt động hoàn chỉnh, đổi chất liệu trực tiếp qua thanh chủ đề và hỗ trợ song ngữ EN/VI."
            : "Complete interactive application templates — switch art mediums live to see entire products transform."}
        </p>
      </div>

      <Tabs defaultValue="edtech">
        <TabsList>
          <TabsTrigger value="edtech">
            {vi ? "1. Bài Học & Quiz EdTech" : "1. EdTech Lesson & Quiz"}
          </TabsTrigger>
          <TabsTrigger value="journal">
            {vi ? "2. Nhật Ký Du Hý Minh Họa" : "2. Illustrated Travel Journal"}
          </TabsTrigger>
          <TabsTrigger value="brainstorm">
            {vi ? "3. Sơ Đồ Tư Duy & AI Muse" : "3. Mindmap & AI Brainstorm"}
          </TabsTrigger>
        </TabsList>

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

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  INK_ICON_NAMES,
  InkIcon,
  InkRippleButton,
  Input,
  Kbd,
  Label,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useInkwellToast,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export function ComponentsSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const { toast } = useInkwellToast();
  const [sliderVal, setSliderVal] = React.useState(68);
  const [page, setPage] = React.useState(2);
  const [iconQuery, setIconQuery] = React.useState("");
  const [mediumChoice, setMediumChoice] = React.useState<string>("dongho");

  const filteredIcons = React.useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    if (!q) return INK_ICON_NAMES;
    return INK_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [iconQuery]);

  return (
    <TooltipProvider>
      <div className="space-y-10">
        <div className="space-y-1.5">
          <h2 className="ink-font-display text-3xl font-bold">
            {vi ? "32 Base UI Components & 45 Icon Vẽ Tay" : "32 Accessible Base UI Components & 45 Organic Icons"}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Xây dựng trên @base-ui/react chuẩn trợ năng WAI-ARIA, tự biến hình theo cả 5 chất liệu hội họa."
              : "Built on @base-ui/react for full WAI-ARIA accessibility and keyboard navigation across all 5 mediums."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Buttons & Badges */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Nút Bấm & Nhãn Đóng Dấu" : "Buttons, InkRipple & Badges"}</CardTitle>
              <CardDescription>
                {vi ? "Chạm để thấy hiệu ứng loang giọt mực & độ nảy giấy." : "Click any button to trigger organic ink-drop ripples."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2.5">
                <InkRippleButton variant="primary">{vi ? "Chấm Mực" : "Primary Ink"}</InkRippleButton>
                <Button variant="secondary">{vi ? "Màu Phụ" : "Secondary"}</Button>
                <Button variant="outline">{vi ? "Viền Nét" : "Outline"}</Button>
                <Button variant="wash">{vi ? "Màu Nước" : "Wash"}</Button>
                <Button variant="seal">{vi ? "Đóng Triện" : "Seal"}</Button>
                <Button variant="ghost">{vi ? "Nhẹ" : "Ghost"}</Button>
                <Button variant="danger">{vi ? "Xóa" : "Danger"}</Button>
              </div>
              <Separator label={vi ? "Nhãn & Phím tắt" : "Badges & Kbd"} />
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Default</Badge>
                <Badge variant="accent">Inkwell</Badge>
                <Badge variant="secondary">Woodblock</Badge>
                <Badge variant="wash">Watercolor</Badge>
                <Badge variant="seal">Đông Hồ</Badge>
                <Badge variant="success">Ready</Badge>
                <Badge variant="warning">Draft</Badge>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </div>
            </CardContent>
          </Card>

          {/* Form Controls */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Biểu Mẫu & Giấy Kẻ Ngang" : "Inputs, Ruled Paper & Select"}</CardTitle>
              <CardDescription>
                {vi ? "Ô nhập viền vẽ tay, gạch chân sổ tay và ô văn bản kẻ dòng." : "Sketchbook frames, notebook underlines, and ruled paper fields."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label requiredMark>{vi ? "Tên tác phẩm" : "Artwork Title"}</Label>
                  <Input defaultValue={vi ? "Hồ Sen Mùa Thu" : "Autumn Lotus Study"} />
                </div>
                <div className="space-y-1">
                  <Label>{vi ? "Chất liệu giấy" : "Paper Stock"}</Label>
                  <Select value={mediumChoice} onValueChange={(v) => v && setMediumChoice(v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dongho">Giấy Điệp Đông Hồ</SelectItem>
                      <SelectItem value="cotton">300gsm Cold-Press Cotton</SelectItem>
                      <SelectItem value="vellum">Translucent Drafting Vellum</SelectItem>
                      <SelectItem value="slate">Moss Classroom Slate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Input
                variant="underline"
                placeholder={vi ? "Ghi chú nhanh kiểu sổ tay gạch chân..." : "Notebook underline quick note..."}
              />
              <Textarea
                ruled
                rows={2}
                defaultValue={
                  vi
                    ? "Pha thêm một chút vàng hoa hoè vào nền giấy điệp để tăng độ ấm."
                    : "Mix a touch of pagoda-tree ochre into the warm wash for soft sunlight."
                }
              />
            </CardContent>
          </Card>

          {/* Selection & Sliders */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Công Tắc, Checkbox, Radio & Thanh Trượt" : "Toggles, Sliders & Progress"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-5">
                <Checkbox defaultChecked label={vi ? "Nét vẽ đôi" : "Double-stroke"} />
                <Switch defaultChecked label={vi ? "Âm thanh bút giấy" : "Paper foley"} />
              </div>

              <RadioGroup defaultValue="hand" className="flex-row flex-wrap gap-4">
                <RadioItem value="subtle" label={vi ? "Mảnh" : "Subtle"} />
                <RadioItem value="hand" label={vi ? "Vẽ tay" : "Hand-drawn"} />
                <RadioItem value="expressive" label={vi ? "Phóng khoáng" : "Expressive"} />
              </RadioGroup>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>{vi ? "Độ ướt cọ màu nước" : "Brush Wetness"}</span>
                  <span className="ink-font-mono">{sliderVal}%</span>
                </div>
                <Slider
                  value={sliderVal}
                  min={0}
                  max={100}
                  onValueChange={(v) => setSliderVal(typeof v === "number" ? v : v[0])}
                />
              </div>

              <Progress value={sliderVal} label={vi ? "Tiến độ hoàn thiện" : "Sketch Progress"} showValue fillStyle="hatch" />

              <ToggleGroup defaultValue={["ink"]}>
                <ToggleGroupItem value="ink">Ink</ToggleGroupItem>
                <ToggleGroupItem value="wash">Wash</ToggleGroupItem>
                <ToggleGroupItem value="hatch">Hatch</ToggleGroupItem>
              </ToggleGroup>
            </CardContent>
          </Card>

          {/* Overlays: Dialog, AlertDialog, Popover, Tooltip, Dropdown, Sheet, Toast */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Hộp Thoại, Popover, Sheet & Thông Báo" : "Overlays, Menus & Pinned Toasts"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2.5">
                <Dialog>
                  <DialogTrigger render={<Button variant="primary" size="sm" />}>
                    {vi ? "Mở Dialog" : "Open Dialog"}
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{vi ? "Sổ Phác Thảo Mới" : "Create New Sketchbook"}</DialogTitle>
                      <DialogDescription>
                        {vi
                          ? "Hộp thoại dựng trên Base UI Dialog với bẫy tiêu điểm và phím ESC."
                          : "Accessible modal powered by Base UI Dialog with focus trapping and Escape handling."}
                      </DialogDescription>
                    </DialogHeader>
                    <Input placeholder={vi ? "Tên tập ký họa..." : "Sketchbook title..."} />
                    <DialogFooter>
                      <DialogClose render={<Button variant="outline" size="sm" />}>
                        {vi ? "Đóng" : "Cancel"}
                      </DialogClose>
                      <DialogClose render={<Button variant="primary" size="sm" />}>
                        {vi ? "Lưu sổ" : "Save"}
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger render={<Button variant="outline" size="sm" />}>
                    AlertDialog
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogTitle>{vi ? "Xác nhận đóng dấu?" : "Seal this edition?"}</AlertDialogTitle>
                    <AlertDialogDescription>
                      {vi
                        ? "Sau khi đóng triện mộc bản, bản thảo sẽ được lưu vào bộ sưu tập."
                        : "Stamping finalizes the proof sheet into your atelier archive."}
                    </AlertDialogDescription>
                    <AlertDialogFooter>
                      <AlertDialogClose render={<Button variant="outline" size="sm" />}>
                        {vi ? "Hủy" : "Cancel"}
                      </AlertDialogClose>
                      <AlertDialogClose render={<Button variant="seal" size="sm" />}>
                        {vi ? "Đóng dấu" : "Stamp"}
                      </AlertDialogClose>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <Popover>
                  <PopoverTrigger render={<Button variant="outline" size="sm" />}>
                    Popover
                  </PopoverTrigger>
                  <PopoverContent>
                    <div className="ink-font-display font-semibold">
                      {vi ? "Ghi chú nhanh" : "Atelier Margin Note"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      {vi
                        ? "Popover tự định vị thông minh bằng Floating UI bên trong Base UI."
                        : "Smart floating positioning powered by Base UI Popover."}
                    </p>
                  </PopoverContent>
                </Popover>

                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
                    Menu ▾
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>{vi ? "Xuất tệp SVG" : "Export SVG"}</DropdownMenuItem>
                    <DropdownMenuItem>{vi ? "Đóng triện đỏ" : "Apply Red Seal"}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{vi ? "Nhân bản trang" : "Duplicate Sheet"}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Sheet>
                  <SheetTrigger render={<Button variant="wash" size="sm" />}>
                    {vi ? "Mở Ngăn Kéo (Sheet)" : "Open Sheet"}
                  </SheetTrigger>
                  <SheetContent>
                    <h3 className="ink-font-display text-xl font-bold">
                      {vi ? "Ngăn Kéo Dụng Cụ Vẽ" : "Artist Tool Drawer"}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink-muted)]">
                      {vi
                        ? "Ngăn kéo trượt mượt từ cạnh màn hình dùng chung giấy nền với chủ đề đang chọn."
                        : "Slide-over sketchbook sheet inheriting your active paper pattern and tokens."}
                    </p>
                  </SheetContent>
                </Sheet>

                <Tooltip>
                  <TooltipTrigger render={<Button variant="ghost" size="sm" />}>
                    {vi ? "Di chuột (Tooltip)" : "Hover Tooltip"}
                  </TooltipTrigger>
                  <TooltipContent>
                    {vi ? "Ghi chú nét tay gọn gàng!" : "Handwritten margin tooltip!"}
                  </TooltipContent>
                </Tooltip>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    toast({
                      title: vi ? "Đã lưu bản thảo!" : "Sketch saved!",
                      description: vi
                        ? "Thông báo dạng giấy ghim góc màn hình."
                        : "Pinned paper-note toast notification.",
                      variant: "success",
                    })
                  }
                >
                  {vi ? "Bắn Toast" : "Trigger Toast"}
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Avatar fallback="ĐH" status="online" />
                <Avatar fallback="MT" status="busy" size="lg" />
                <Spinner size={24} />
                <Skeleton className="h-7 w-28" />
              </div>

              <Alert variant="info" title={vi ? "Mẹo phối màu" : "Pigment Tip"}>
                {vi
                  ? "Mọi component đều tuân thủ tỉ lệ tương phản >= 4.5:1 ở cả 10 tổ hợp chủ đề × Sáng/Tối."
                  : "Every component maintains >= 4.5:1 contrast across all 10 medium × mode combinations."}
              </Alert>
            </CardContent>
          </Card>

          {/* Navigation, Tabs, Accordion & Collapsible */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Điều Hướng, Tab & Mục Xếp Gấp" : "Navigation, Accordion & Tabs"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Breadcrumb
                items={[
                  { label: "Inkwell" },
                  { label: vi ? "Sổ tay" : "Sketchbook" },
                  { label: vi ? "Tranh Đông Hồ" : "Đông Hồ Study" },
                ]}
              />

              <Accordion defaultValue={["a1"]}>
                <AccordionItem value="a1">
                  <AccordionTrigger>
                    {vi ? "Tại sao không dùng phong cách Pixel Art?" : "Why strictly zero pixel art?"}
                  </AccordionTrigger>
                  <AccordionContent>
                    {vi
                      ? "Inkwell tôn vinh nét cong hữu cơ, độ loang màu nước, vết mực sắt và đường khắc gỗ thủ công."
                      : "Inkwell celebrates organic curved strokes, cold-press watercolor bleeds, and carved woodblock craft."}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="a2">
                  <AccordionTrigger>
                    {vi ? "Có hỗ trợ copy-paste như shadcn không?" : "Does it support shadcn Registry?"}
                  </AccordionTrigger>
                  <AccordionContent>
                    {vi
                      ? "Có! Bạn có thể cài gói npm inkwell-ui hoặc kéo từng file JSON qua /r/*.json và @inkwell-ui/cli."
                      : "Yes! Install the standalone npm package or pull individual components via /r/*.json and @inkwell-ui/cli."}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Collapsible>
                <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
                  {vi ? "Xem thêm ghi chú kỹ thuật ▾" : "Toggle Technical Note ▾"}
                </CollapsibleTrigger>
                <CollapsibleContent>
                  {vi
                    ? "Mọi đường SVG đều sinh từ PRNG Mulberry32 theo seed cố định."
                    : "All sketchy SVG borders use Mulberry32 deterministic seeding."}
                </CollapsibleContent>
              </Collapsible>

              <CardFooter className="px-0 pb-0">
                <Pagination page={page} totalPages={5} onPageChange={setPage} />
              </CardFooter>
            </CardContent>
          </Card>

          {/* Tabs + CodeBlock */}
          <Card>
            <CardHeader>
              <CardTitle>{vi ? "Tabs & Khối Mã Nguồn" : "Tabs & Sketchbook CodeBlock"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs defaultValue="usage">
                <TabsList>
                  <TabsTrigger value="usage">{vi ? "Cách dùng" : "Usage"}</TabsTrigger>
                  <TabsTrigger value="tokens">{vi ? "CSS Tokens" : "CSS Tokens"}</TabsTrigger>
                </TabsList>
                <TabsContent value="usage">
                  <CodeBlock
                    filename="Example.tsx"
                    code={`<SketchBox seed="note-1" fillStyle="hachure">
  <WoodblockSeal text="SEN\\nVIỆT" />
  <Button variant="primary">Chấm Mực</Button>
</SketchBox>`}
                  />
                </TabsContent>
                <TabsContent value="tokens">
                  <CodeBlock
                    language="css"
                    filename="theme-override.css"
                    code={`[data-inkwell-theme="woodblock"] {
  --ink-bg: #f6eed9; /* Giấy Điệp */
  --ink-accent: #c03221; /* Đỏ Son Thiên Thai */
}`}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* 45 Hand-Drawn Organic SVG Icons Browser */}
        <section className="ink-frame p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="ink-font-display text-xl font-bold">
                {vi ? `Bộ ${INK_ICON_NAMES.length} Icon SVG Vẽ Tay Hữu Cơ` : `${INK_ICON_NAMES.length} Custom Hand-Drawn SVG Icons`}
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">
                {vi
                  ? "Nét đầu tròn mềm mại kiểu bút mực, hỗ trợ import trực tiếp từ inkwell-ui/icons."
                  : "Organic calligraphic paths with rounded caps — import cleanly from inkwell-ui/icons."}
              </p>
            </div>
            <Input
              value={iconQuery}
              onChange={(e) => setIconQuery(e.target.value)}
              placeholder={vi ? "Tìm icon (VD: Lotus, Pen, Seal)..." : "Filter icons (e.g. Lotus, Pen)..."}
              className="h-9 max-w-xs"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9">
            {filteredIcons.map((name) => (
              <div
                key={name}
                className="ink-surface flex flex-col items-center gap-1.5 p-2.5 text-center transition-colors hover:bg-[var(--ink-wash-a)]"
              >
                <InkIcon name={name} size={22} className="text-[var(--ink-fg)]" />
                <span className="ink-font-mono w-full truncate text-[10px] text-[var(--ink-muted)]">
                  {name.replace(/Icon$/, "")}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </TooltipProvider>
  );
}

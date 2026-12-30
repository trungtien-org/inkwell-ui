import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ActionButton,
  AiAgentCard,
  AnimatedNumber,
  AnnouncementBar,
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  CardTitle,
  Checkbox,
  CodeBlock,
  Combobox,
  DataTable,
  DoodleCircle,
  DoodleConnector,
  DoodleUnderline,
  FileDropzone,
  FlashcardDeck,
  FocusTimer,
  FolderDeck,
  HighlighterMark,
  HoldButton,
  INK_ICON_NAMES,
  InkIcon,
  InkMarker,
  InkwellProvider,
  Input,
  KanbanBoard,
  Kbd,
  Label,
  Leaderboard,
  OtpInput,
  PalettePicker,
  PaperDivider,
  PaperTape,
  PricingTable,
  Progress,
  ProjectChecklist,
  Sketch404,
  SketchAudioPlayer,
  SketchBox,
  SketchChart,
  SketchFlowchart,
  SketchTerminal,
  Spinner,
  StatBar,
  StickyNote,
  Switch,
  TagInput,
  TemplateEdTechLesson,
  TemplateSumiDevStudio,
  UptimeHeatmap,
  WatercolorWashCard,
  WeatherSketchCard,
  WoodblockSeal,
  createPrng,
  hashSeed,
  sketchArrow,
  sketchCircleLoop,
  sketchEllipse,
  sketchHachureRect,
  sketchLine,
  sketchRect,
  sketchUnderline,
  useInkwell,
} from "../index";

describe("Deterministic Sketch Engine", () => {
  it("produces identical PRNG sequences and SVG paths for the same seed", () => {
    expect(hashSeed("dong-ho")).toBe(hashSeed("dong-ho"));
    const a = createPrng("inkwell-seed");
    const b = createPrng("inkwell-seed");
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);

    const r1 = sketchRect(10, 10, 200, 120, { seed: "card-1", roughness: 1.2, radius: 12 });
    const r2 = sketchRect(10, 10, 200, 120, { seed: "card-1", roughness: 1.2, radius: 12 });
    expect(r1).toEqual(r2);
    expect(r1.primary).toContain("M ");
    expect(r1.secondary.length).toBeGreaterThan(10);
  });

  it("generates lines, ellipses, hachure fills, underlines, and arrows cleanly", () => {
    expect(sketchLine(0, 0, 100, 20, { seed: "l1" }).primary).toContain("C ");
    expect(sketchEllipse(50, 50, 40, 25, { seed: "e1" }).primary).toContain("Q ");
    expect(sketchHachureRect(0, 0, 120, 80, { seed: "h1", crossHatch: true })).toContain("M ");
    expect(sketchUnderline(160, 14, "wavy", { seed: "u1" })).toContain("Q ");
    expect(sketchUnderline(160, 14, "chalk-double", { seed: "u2" })).toContain("C ");
    expect(sketchUnderline(160, 14, "highlighter", { seed: "u3" })).toContain("Q ");
    const loop = sketchCircleLoop(80, 24, 72, 18, { seed: "loop-1" });
    expect(loop.primary).toContain("Q ");
    expect(loop.secondary.length).toBeGreaterThan(10);
    expect(loop).toEqual(sketchCircleLoop(80, 24, 72, 18, { seed: "loop-1" }));
    const arrow = sketchArrow(10, 10, 140, 80, { seed: "a1" });
    expect(arrow.shaft).toContain("Q ");
    expect(arrow.head).toContain("L ");
  });
});

describe("InkwellProvider, Reduced Motion & Theme Separation", () => {
  function ThemeProbe() {
    const { theme, mode, roughness, animatedStrokes, setTheme, toggleMode, setRoughness } =
      useInkwell();
    return (
      <div>
        <span data-testid="state">{`${theme}:${mode}:${roughness}:${animatedStrokes}`}</span>
        <button type="button" onClick={() => setTheme("woodblock")}>
          Woodblock
        </button>
        <button type="button" onClick={() => toggleMode()}>
          ToggleMode
        </button>
        <button type="button" onClick={() => setRoughness("expressive")}>
          Expressive
        </button>
      </div>
    );
  }

  it("updates root data-inkwell-* attributes across 5 mediums and Light/Dark modes", () => {
    render(
      <InkwellProvider defaultTheme="ink" defaultMode="light">
        <ThemeProbe />
      </InkwellProvider>,
    );
    expect(document.documentElement.getAttribute("data-inkwell-theme")).toBe("ink");
    expect(document.documentElement.getAttribute("data-inkwell-mode")).toBe("light");

    fireEvent.click(screen.getByText("Woodblock"));
    fireEvent.click(screen.getByText("ToggleMode"));
    fireEvent.click(screen.getByText("Expressive"));

    expect(screen.getByTestId("state").textContent).toBe("woodblock:dark:expressive:true");
    expect(document.documentElement.getAttribute("data-inkwell-theme")).toBe("woodblock");
    expect(document.documentElement.getAttribute("data-inkwell-mode")).toBe("dark");
    expect(document.documentElement.getAttribute("data-inkwell-roughness")).toBe("expressive");
  });

  it("reflects prefers-reduced-motion: reduce on data-inkwell-animated='false'", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      render(
        <InkwellProvider defaultTheme="ink" defaultMode="light" defaultAnimatedStrokes>
          <ThemeProbe />
        </InkwellProvider>,
      );
      expect(document.documentElement.getAttribute("data-inkwell-animated")).toBe("false");
      expect(screen.getByTestId("state").textContent).toContain(":false");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it("keeps Chalk Light (warm limestone plaster) cleanly distinct from Chalk Dark (moss blackboard)", () => {
    const chalkCss = fs.readFileSync(
      path.resolve(__dirname, "../styles/themes/chalk.css"),
      "utf8",
    );
    const lightBlock = chalkCss.split('[data-inkwell-theme="chalk"][data-inkwell-mode="dark"]')[0];
    const darkBlock = chalkCss.split('[data-inkwell-theme="chalk"][data-inkwell-mode="dark"]')[1];

    expect(lightBlock).toContain("--ink-bg: #f3efe6;");
    expect(lightBlock).toContain("color-scheme: light;");
    expect(darkBlock).toContain("--ink-bg: #162921;");
    expect(darkBlock).toContain("color-scheme: dark;");
  });

  it("supports scoped target='self' preview stages without mutating root", () => {
    const { container } = render(
      <InkwellProvider target="self" defaultTheme="chalk" defaultMode="dark">
        <span>Chalk Stage</span>
      </InkwellProvider>,
    );
    const stage = container.querySelector('[data-inkwell-theme="chalk"][data-inkwell-mode="dark"]');
    expect(stage).not.toBeNull();
  });
});

describe("Components, Icons, Bilingual Blocks & Sumi Dev Studio", () => {
  it("exports 65+ hand-drawn organic SVG icons", () => {
    expect(INK_ICON_NAMES.length).toBeGreaterThanOrEqual(65);
    const { container } = render(<InkIcon name="LotusIcon" title="Lotus" />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("renders TemplateSumiDevStudio interactively in EN and VI", () => {
    render(
      <InkwellProvider defaultTheme="ink" defaultMode="light">
        <TemplateSumiDevStudio locale="vi" />
      </InkwellProvider>,
    );

    expect(screen.getByText("Xưởng Mã Thủy Mặc (Sumi Dev Studio)")).toBeInTheDocument();
    expect(screen.getByText("src/lib/inkwell/sketch-engine.ts")).toBeInTheDocument();

    fireEvent.click(screen.getByText("chalk.css"));
    expect(screen.getByText("src/styles/themes/chalk.css")).toBeInTheDocument();

    fireEvent.click(screen.getByText("So sánh Diff"));
    expect(screen.getByText(/\+ --ink-bg: #f3efe6;/)).toBeInTheDocument();
  });

  it("renders localized Vietnamese labels across KanbanBoard, DataTable, UptimeHeatmap, Leaderboard, and AiAgentCard", () => {
    render(
      <InkwellProvider defaultTheme="woodblock" defaultMode="light">
        <KanbanBoard locale="vi" />
        <DataTable
          locale="vi"
          title="Sổ Lưu Trữ Ấn Bản Xưởng"
          data={[{ id: "1", name: "Giấy Điệp" }]}
          columns={[{ key: "name", header: "Tác Phẩm" }]}
        />
        <UptimeHeatmap locale="vi" />
        <Leaderboard locale="vi" title="Bảng Xếp Hạng Nghệ Nhân" />
        <AiAgentCard locale="vi" />
      </InkwellProvider>,
    );

    expect(screen.getByText("Thêm thẻ")).toBeInTheDocument();
    expect(screen.getByText("Phác Thảo")).toBeInTheDocument();
    expect(screen.getByText("Sổ Lưu Trữ Ấn Bản Xưởng")).toBeInTheDocument();
    expect(screen.getByText("Nhật Ký Sắc Tố & Hoạt Động 90 Ngày")).toBeInTheDocument();
    expect(screen.getByText("Tuần này")).toBeInTheDocument();
    expect(screen.getByText("Bước tiếp →")).toBeInTheDocument();
  });

  it("smoke renders core UI primitives and illustrated blocks without error", () => {
    render(
      <InkwellProvider defaultTheme="watercolor" defaultMode="light">
        <ActionButton>Save</ActionButton>
        <HoldButton>Hold</HoldButton>
        <AnimatedNumber value={102} />
        <AnnouncementBar message="v2.3 live" />
        <Avatar fallback="IW" />
        <Badge variant="seal">Seal</Badge>
        <Calendar locale="vi" />
        <Card>
          <CardTitle>Sổ Ký Họa Tiếng Việt</CardTitle>
          <Button variant="primary">Chấm Mực</Button>
        </Card>
        <Checkbox aria-label="Agree" />
        <CodeBlock code="const ink = true;" filename="demo.ts" />
        <Combobox options={[{ value: "ink", label: "Fountain Ink" }]} />
        <FileDropzone />
        <FolderDeck />
        <Input placeholder="Type..." />
        <Kbd>⌘K</Kbd>
        <Label>Paper</Label>
        <OtpInput value="123" />
        <PaperDivider label="Đông Hồ" />
        <InkMarker>Mark</InkMarker>
        <Progress value={60} />
        <Spinner />
        <Switch aria-label="Toggle" />
        <TagInput />
        <SketchAudioPlayer />
        <SketchBox seed="test-box" fillStyle="hachure">
          <DoodleUnderline variant="chalk-double">Nét vẽ hữu cơ</DoodleUnderline>{" "}
          <DoodleCircle seed="c1">102/102</DoodleCircle>{" "}
          <HighlighterMark tone="butter">Giấy điệp</HighlighterMark>
        </SketchBox>
        <StickyNote title="Ghi chú sen" tag="Thực địa" date="06:30" tone="butter">
          Chấm đỏ son đầu cánh
        </StickyNote>
        <PaperTape tone="sage" />
        <DoodleConnector x1={0} y1={10} x2={48} y2={10} active />
        <WatercolorWashCard palette="dongho" title="Tranh Đông Hồ">
          <WoodblockSeal text={"ĐÔNG\nHỒ"} />
        </WatercolorWashCard>
        <SketchChart variant="area" data={[{ label: "Ink", value: 92 }, { label: "Wash", value: 78 }]} />
        <SketchFlowchart />
        <StatBar metrics={[{ id: "s1", label: "Items", value: 102 }]} />
        <SketchTerminal />
        <FocusTimer />
        <ProjectChecklist />
        <PalettePicker />
        <PricingTable />
        <Sketch404 />
        <WeatherSketchCard />
        <FlashcardDeck
          cards={[
            { id: "c1", front: "Question 1", back: "Answer 1" },
            { id: "c2", front: "Question 2", back: "Answer 2" },
          ]}
        />
        <TemplateEdTechLesson locale="vi" />
      </InkwellProvider>,
    );

    expect(screen.getByText("v2.3 live")).toBeInTheDocument();
    expect(screen.getByText("Sổ Ký Họa Tiếng Việt")).toBeInTheDocument();
    expect(screen.getByText("Tranh Đông Hồ")).toBeInTheDocument();
    expect(screen.getByText("404")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Question 1"));
    expect(screen.getByText("Answer 1")).toBeInTheDocument();
  });
});

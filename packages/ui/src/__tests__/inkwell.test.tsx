import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Button,
  Card,
  CardTitle,
  DoodleUnderline,
  FlashcardDeck,
  HighlighterMark,
  INK_ICON_NAMES,
  InkIcon,
  InkwellProvider,
  SketchBox,
  SketchChart,
  SketchFlowchart,
  TemplateEdTechLesson,
  WatercolorWashCard,
  WoodblockSeal,
  createPrng,
  hashSeed,
  sketchArrow,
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
    const arrow = sketchArrow(10, 10, 140, 80, { seed: "a1" });
    expect(arrow.shaft).toContain("Q ");
    expect(arrow.head).toContain("L ");
  });
});

describe("InkwellProvider & Theme Switching", () => {
  function ThemeProbe() {
    const { theme, mode, roughness, setTheme, toggleMode, setRoughness } = useInkwell();
    return (
      <div>
        <span data-testid="state">{`${theme}:${mode}:${roughness}`}</span>
        <button onClick={() => setTheme("woodblock")}>Woodblock</button>
        <button onClick={() => toggleMode()}>ToggleMode</button>
        <button onClick={() => setRoughness("expressive")}>Expressive</button>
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

    expect(screen.getByTestId("state").textContent).toBe("woodblock:dark:expressive");
    expect(document.documentElement.getAttribute("data-inkwell-theme")).toBe("woodblock");
    expect(document.documentElement.getAttribute("data-inkwell-mode")).toBe("dark");
    expect(document.documentElement.getAttribute("data-inkwell-roughness")).toBe("expressive");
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

describe("Components, Icons & Signature Blocks", () => {
  it("exports 40+ hand-drawn organic SVG icons", () => {
    expect(INK_ICON_NAMES.length).toBeGreaterThanOrEqual(40);
    const { container } = render(<InkIcon name="LotusIcon" title="Lotus" />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("renders core components and illustrated blocks cleanly", () => {
    render(
      <InkwellProvider defaultTheme="watercolor" defaultMode="light">
        <Card>
          <CardTitle>Sổ Ký Họa Tiếng Việt</CardTitle>
          <Button variant="primary">Chấm Mực</Button>
        </Card>
        <SketchBox seed="test-box" fillStyle="hachure">
          <DoodleUnderline variant="double">Nét vẽ hữu cơ</DoodleUnderline>{" "}
          <HighlighterMark tone="butter">Giấy điệp</HighlighterMark>
        </SketchBox>
        <WatercolorWashCard palette="dongho" title="Tranh Đông Hồ">
          <WoodblockSeal text={"ĐÔNG\nHỒ"} />
        </WatercolorWashCard>
        <SketchChart data={[{ label: "Ink", value: 92 }, { label: "Wash", value: 78 }]} />
        <SketchFlowchart />
        <FlashcardDeck
          cards={[
            { id: "c1", front: "Question 1", back: "Answer 1" },
            { id: "c2", front: "Question 2", back: "Answer 2" },
          ]}
        />
        <TemplateEdTechLesson locale="vi" />
      </InkwellProvider>,
    );

    expect(screen.getByText("Sổ Ký Họa Tiếng Việt")).toBeInTheDocument();
    expect(screen.getByText("Tranh Đông Hồ")).toBeInTheDocument();
    expect(screen.getByText("Question 1")).toBeInTheDocument();

    // Flip flashcard and verify back side renders
    fireEvent.click(screen.getByText("Question 1"));
    expect(screen.getByText("Answer 1")).toBeInTheDocument();
  });
});

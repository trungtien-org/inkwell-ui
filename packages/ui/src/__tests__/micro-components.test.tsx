import * as React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AvatarGroup,
  BrushRating,
  CopyField,
  DEFAULT_INKWELL_PIGMENTS,
  EmptyState,
  InkStatusDot,
  InkwellProvider,
  InlineEdit,
  NumberStepper,
  PigmentMeter,
  PigmentSwatchPicker,
  SealHoldConfirm,
  SegmentedControl,
  SketchSparkline,
} from "../index";

function withProvider(ui: React.ReactElement, animatedStrokes = true) {
  return render(
    <InkwellProvider target="self" theme="woodblock" mode="light" animatedStrokes={animatedStrokes}>
      {ui}
    </InkwellProvider>,
  );
}

describe("Wave 6 Micro-Components (v2.4.0)", () => {
  it("SegmentedControl renders radiogroup and switches via click and ArrowRight", () => {
    const onChange = vi.fn();
    withProvider(
      <SegmentedControl
        aria-label="Nib style"
        defaultValue="fine"
        onValueChange={onChange}
        options={[
          { value: "fine", label: "Fine" },
          { value: "brush", label: "Brush" },
          { value: "cut", label: "Cut", disabled: true },
        ]}
      />,
    );
    const fine = screen.getByRole("radio", { name: "Fine" });
    const brush = screen.getByRole("radio", { name: "Brush" });
    expect(fine.getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(fine, { key: "ArrowRight" });
    expect(brush.getAttribute("aria-checked")).toBe("true");
    expect(onChange).toHaveBeenCalledWith("brush");
    // Disabled option is skipped when wrapping right
    fireEvent.keyDown(brush, { key: "ArrowRight" });
    expect(fine.getAttribute("aria-checked")).toBe("true");
  });

  it("NumberStepper respects min/max/step and spinbutton keyboard shortcuts", () => {
    const onChange = vi.fn();
    withProvider(
      <NumberStepper defaultValue={2} min={1} max={3} step={0.5} unit="mm" label="Nib" onValueChange={onChange} />,
    );
    const spin = screen.getByRole("spinbutton", { name: "Nib" });
    expect(spin.getAttribute("aria-valuenow")).toBe("2");
    fireEvent.click(screen.getByRole("button", { name: "Increase" }));
    expect(onChange).toHaveBeenLastCalledWith(2.5);
    fireEvent.keyDown(spin, { key: "End" });
    expect(spin.getAttribute("aria-valuenow")).toBe("3");
    expect((screen.getByRole("button", { name: "Increase" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.keyDown(spin, { key: "Home" });
    expect(spin.getAttribute("aria-valuenow")).toBe("1");
    expect((screen.getByRole("button", { name: "Decrease" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("InkStatusDot renders organic dot with accessible label and status role when icon-only", () => {
    const { rerender } = withProvider(<InkStatusDot tone="success" pulse label="Live studio" />);
    expect(screen.getByText("Live studio")).toBeTruthy();
    rerender(
      <InkwellProvider target="self">
        <InkStatusDot tone="danger" aria-label="Low ink" />
      </InkwellProvider>,
    );
    expect(screen.getByRole("status", { name: "Low ink" })).toBeTruthy();
  });

  it("CopyField copies value and announces Copied state", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onCopy = vi.fn();
    withProvider(
      <CopyField value="INK-DONGHO-2026" copyLabel="Copy" copiedLabel="Copied" onCopy={onCopy} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith("INK-DONGHO-2026"));
    expect(await screen.findByText("Copied")).toBeTruthy();
  });

  it("InlineEdit commits on Enter and reverts on Escape", () => {
    const onSave = vi.fn();
    withProvider(<InlineEdit defaultValue="Lotus Draft" label="Title" onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: /Edit: Lotus Draft/i }));
    const input = screen.getByRole("textbox", { name: "Title" }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Lotus Final" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("Lotus Final");
    expect(screen.getByRole("button", { name: /Edit: Lotus Final/i })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Edit: Lotus Final/i }));
    const input2 = screen.getByRole("textbox", { name: "Title" }) as HTMLInputElement;
    fireEvent.change(input2, { target: { value: "Discard me" } });
    fireEvent.keyDown(input2, { key: "Escape" });
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /Edit: Lotus Final/i })).toBeTruthy();
  });

  it("AvatarGroup caps visible items and triggers overflow button", () => {
    const onOverflow = vi.fn();
    withProvider(
      <AvatarGroup
        max={2}
        onOverflowClick={onOverflow}
        items={[
          { name: "Minh Khoi" },
          { name: "Lan Anh" },
          { name: "Dong Ho" },
          { name: "Truc Mai" },
        ]}
      />,
    );
    const moreBtn = screen.getByRole("button", { name: "+2 more" });
    expect(moreBtn.textContent).toBe("+2");
    fireEvent.click(moreBtn);
    expect(onOverflow).toHaveBeenCalledTimes(1);
  });

  it("BrushRating supports click, ArrowRight, and readOnly img semantics", () => {
    const onChange = vi.fn();
    const { rerender } = withProvider(
      <BrushRating defaultValue={2} max={5} shape="seal" label="Texture" onValueChange={onChange} />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "4 of 5" }));
    expect(onChange).toHaveBeenCalledWith(4);
    expect(screen.getByText("4 / 5")).toBeTruthy();

    rerender(
      <InkwellProvider target="self">
        <BrushRating value={5} max={5} readOnly label="Texture" />
      </InkwellProvider>,
    );
    expect(screen.getByRole("img", { name: "Texture: 5 / 5" })).toBeTruthy();
  });

  it("SketchSparkline renders deterministic SVG and updates readout on ArrowLeft", () => {
    withProvider(
      <SketchSparkline
        data={[10, 25, 42]}
        seed="test-spark"
        aria-label="Registry growth"
      />,
    );
    const chart = screen.getByRole("img", { name: /Registry growth/i });
    expect(chart.getAttribute("aria-label")).toContain("42");
    fireEvent.keyDown(chart, { key: "ArrowLeft" });
    expect(chart.getAttribute("aria-label")).toContain("25");
  });

  it("PigmentMeter computes threshold zones and role=meter ARIA attributes", () => {
    withProvider(
      <PigmentMeter value={90} low={35} high={75} optimum={50} label="Ink jar" />,
    );
    const meter = screen.getByRole("meter", { name: "Ink jar" });
    expect(meter.getAttribute("aria-valuenow")).toBe("90");
    expect(meter.getAttribute("aria-valuetext")).toContain("Limit");
    expect(screen.getByText("90%")).toBeTruthy();
  });

  it("SealHoldConfirm cancels early release, confirms after hold, and supports 2-tap keyboard fallback", () => {
    vi.useFakeTimers();
    try {
      const onConfirm = vi.fn();
      withProvider(
        <SealHoldConfirm durationMs={500} resetAfterMs={0} onConfirm={onConfirm} />,
      );
      const btn = screen.getByRole("button", { name: /Hold to Seal/i });
      // Early release should NOT confirm
      fireEvent.pointerDown(btn, { button: 0 });
      act(() => vi.advanceTimersByTime(200));
      fireEvent.pointerUp(btn);
      act(() => vi.advanceTimersByTime(500));
      expect(onConfirm).not.toHaveBeenCalled();

      // Full hold SHOULD confirm
      fireEvent.pointerDown(btn, { button: 0 });
      act(() => vi.advanceTimersByTime(520));
      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(btn.textContent).toContain("Sealed!");
    } finally {
      vi.useRealTimers();
    }

    // 2-tap keyboard fallback
    const onKeyConfirm = vi.fn();
    withProvider(
      <SealHoldConfirm durationMs={900} resetAfterMs={0} onConfirm={onKeyConfirm} />,
    );
    const kbBtn = screen.getAllByRole("button", { name: /Hold to Seal/i })[0];
    fireEvent.keyDown(kbBtn, { key: "Enter" });
    fireEvent.keyUp(kbBtn, { key: "Enter" });
    expect(kbBtn.textContent).toContain("Press again to confirm");
    fireEvent.keyDown(kbBtn, { key: "Enter" });
    expect(onKeyConfirm).toHaveBeenCalledTimes(1);
  });

  it("PigmentSwatchPicker renders default mineral swatches and navigates with arrows", () => {
    const onChange = vi.fn();
    withProvider(
      <PigmentSwatchPicker
        options={DEFAULT_INKWELL_PIGMENTS}
        defaultValue={DEFAULT_INKWELL_PIGMENTS[0].value}
        onValueChange={onChange}
      />,
    );
    const first = screen.getByRole("radio", { name: /Thiên Thai Vermilion/i });
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith(
      DEFAULT_INKWELL_PIGMENTS[1].value,
      DEFAULT_INKWELL_PIGMENTS[1],
    );
    expect(screen.getByText("#D49B27")).toBeTruthy();
  });

  it("EmptyState renders role=status with title, description, and action buttons", () => {
    withProvider(
      <EmptyState
        title="Blank paper"
        description="Nothing here yet."
        action={<button type="button">Reset</button>}
      />,
    );
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByText("Blank paper")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reset" })).toBeTruthy();
  });
});

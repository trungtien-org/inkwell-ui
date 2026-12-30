import * as React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CodeBlock,
  CopyField,
  InkwellProvider,
  PalettePicker,
  PromptLibrary,
  SecretField,
} from "../index";

function withProvider(ui: React.ReactElement) {
  return render(
    <InkwellProvider target="self" theme="ink" mode="light">
      {ui}
    </InkwellProvider>,
  );
}

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");

function setMockClipboard(value: unknown) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value,
  });
}

afterEach(() => {
  vi.useRealTimers();
  if (originalClipboard) {
    Object.defineProperty(navigator, "clipboard", originalClipboard);
  } else {
    // @ts-expect-error cleanup test property
    delete navigator.clipboard;
  }
});

describe("Clipboard reliability: resolve, reject, unavailable, and timer safety", () => {
  it("CopyField: resolves with exact sample payload; rejects & unavailable never show Copied or call onCopy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setMockClipboard({ writeText });
    const onCopy = vi.fn();

    const { rerender } = withProvider(
      <CopyField value="sample-command-v1" copyLabel="Copy" copiedLabel="Copied" onCopy={onCopy} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("sample-command-v1"));
    expect(onCopy).toHaveBeenCalledWith("sample-command-v1");
    expect(await screen.findByText("Copied")).toBeTruthy();

    // Reject path
    const rejectWrite = vi.fn().mockRejectedValue(new Error("Permission denied"));
    setMockClipboard({ writeText: rejectWrite });
    const onCopyReject = vi.fn();
    rerender(
      <InkwellProvider target="self" theme="ink" mode="light">
        <CopyField value="sample-command-v2" copyLabel="Copy" copiedLabel="Copied" onCopy={onCopyReject} />
      </InkwellProvider>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Copied")).toBeNull();
    expect(onCopyReject).not.toHaveBeenCalled();

    // Unavailable path
    setMockClipboard(undefined);
    const onCopyUnavail = vi.fn();
    rerender(
      <InkwellProvider target="self" theme="ink" mode="light">
        <CopyField value="sample-command-v3" copyLabel="Copy" copiedLabel="Copied" onCopy={onCopyUnavail} />
      </InkwellProvider>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Copied")).toBeNull();
    expect(onCopyUnavail).not.toHaveBeenCalled();
  });

  it("CopyField: stale success timer does not clear a newer error state", async () => {
    vi.useFakeTimers();
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Blocked"));
    setMockClipboard({ writeText });

    withProvider(<CopyField value="sample-timer-check" copyLabel="Copy" copiedLabel="Copied" />);
    const btn = screen.getByRole("button", { name: "Copy" });

    // Click 1 succeeds -> schedules 1800ms reset
    await act(async () => {
      fireEvent.click(btn);
      await Promise.resolve();
    });
    expect(screen.getByText("Copied")).toBeTruthy();

    // Advance 1000ms, then click 2 rejects -> schedules 3200ms error reset and clears old 1800ms timer
    await act(async () => {
      vi.advanceTimersByTime(1000);
      fireEvent.click(btn);
      await Promise.resolve();
    });
    expect(screen.getByRole("alert")).toBeTruthy();

    // Advance another 1000ms (past the original 1800ms mark!) -> error MUST still be visible
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("alert")).toBeTruthy();
  });

  it("SecretField: copies dummy secret on resolve, shows alert without leaking secret on reject/unavailable", async () => {
    const dummySecret = "ink_dummy_sample_0000";
    const writeText = vi.fn().mockResolvedValue(undefined);
    setMockClipboard({ writeText });
    const onCopy = vi.fn();

    withProvider(<SecretField label="Demo Key" value={dummySecret} onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(dummySecret));
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("Copied")).toBeTruthy();

    // Reject -> no Copied, no onCopy, alert text does NOT leak dummySecret
    setMockClipboard({ writeText: vi.fn().mockRejectedValue(new Error("Denied")) });
    fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).not.toContain(dummySecret);
    expect(screen.queryByText("Copied")).toBeNull();
    expect(onCopy).toHaveBeenCalledTimes(1);

    // Unavailable -> still shows alert, no Copied
    setMockClipboard(undefined);
    fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Copied")).toBeNull();
  });

  it("CodeBlock, PromptLibrary, and PalettePicker handle resolve, reject, and unavailable honestly", async () => {
    // 1. CodeBlock unavailable -> shows alert, never Copied
    setMockClipboard(undefined);
    withProvider(<CodeBlock code="const sample = 1;" filename="sample.ts" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Copied")).toBeNull();

    // CodeBlock retry after clipboard resolves -> Copied!
    const codeWrite = vi.fn().mockResolvedValue(undefined);
    setMockClipboard({ writeText: codeWrite });
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }));
    await waitFor(() => expect(codeWrite).toHaveBeenCalledWith("const sample = 1;"));
    expect(await screen.findByText("Copied")).toBeTruthy();

    // 2. PromptLibrary reject -> alert, onCopyPrompt NOT called
    const onCopyPrompt = vi.fn();
    setMockClipboard({ writeText: vi.fn().mockRejectedValue(new Error("Denied")) });
    withProvider(<PromptLibrary onCopyPrompt={onCopyPrompt} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Copy Prompt" })[0]);
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(onCopyPrompt).not.toHaveBeenCalled();

    // PromptLibrary resolve -> Copied Prompt! + callback called
    const promptWrite = vi.fn().mockResolvedValue(undefined);
    setMockClipboard({ writeText: promptWrite });
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }));
    await waitFor(() => expect(onCopyPrompt).toHaveBeenCalledTimes(1));
    expect(await screen.findByText("Copied Prompt!")).toBeTruthy();

    // 3. PalettePicker reject vs resolve
    const onCopyHex = vi.fn();
    setMockClipboard({ writeText: vi.fn().mockRejectedValue(new Error("Denied")) });
    withProvider(<PalettePicker onCopyHex={onCopyHex} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy Hex" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(onCopyHex).not.toHaveBeenCalled();

    const hexWrite = vi.fn().mockResolvedValue(undefined);
    setMockClipboard({ writeText: hexWrite });
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }));
    await waitFor(() => expect(hexWrite).toHaveBeenCalledWith("#C03221"));
    expect(onCopyHex).toHaveBeenCalledWith("#C03221");
    expect(await screen.findByText("Copied!")).toBeTruthy();
  });
});

import { describe, expect, it } from "vitest";
import { formatDuration } from "./format";

describe("formatDuration", () => {
  it("formats seconds and minutes cleanly", () => {
    expect(formatDuration(0)).toBe("0:00");
    expect(formatDuration(9.8)).toBe("0:09");
    expect(formatDuration(65)).toBe("1:05");
  });

  it("switches to H:MM:SS at one hour and above", () => {
    expect(formatDuration(3600)).toBe("1:00:00");
    expect(formatDuration(3661)).toBe("1:01:01");
  });

  it("clamps negative and non-finite inputs to 0:00", () => {
    expect(formatDuration(-5)).toBe("0:00");
    expect(formatDuration(Number.NaN)).toBe("0:00");
    expect(formatDuration(Number.POSITIVE_INFINITY)).toBe("0:00");
  });
});

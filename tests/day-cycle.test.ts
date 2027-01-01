import { describe, expect, it } from "vitest";
import { getDayState } from "../src/app/App";

describe("day-cycle interpolation", () => {
  it("preserves the dawn keyframe and interpolates toward midday", () => {
    const dawn = getDayState(0.38);
    const between = getDayState(0.44);

    expect(dawn.waterCol).toBe(0x4d9aa4);
    expect(between.waterCol).not.toBe(dawn.waterCol);
    expect(between.sunInt).toBeGreaterThan(dawn.sunInt);
  });
});

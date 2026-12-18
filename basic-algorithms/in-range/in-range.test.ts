import { describe, expect, it } from "@jest/globals";
import inRange from './in-range.js'

describe("inRange", () => {
  it("both `start` and `end` specified", () => {
    expect(inRange(1, 3, 5)).toBe(true);
    expect(inRange(0, 1, 5)).toBe(false);
  });
  it("builds a descending range with a negative step", () => {
    expect(inRange(-3, -1, -5)).toBe(true);
    expect(inRange(2, 5, 1)).toBe(true);
  });
  it("only two arguments should set start to 0 and end becomes 2nd argument", () => {
    expect(inRange(1, 5)).toBe(true);
    expect(inRange(-1, -5)).toBe(true);
  });
});

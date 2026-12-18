import { describe, expect, it } from "@jest/globals";
import { flattenArray } from "./flatten.js";

describe("flattenArray", () => {
  it("flattens multiple nesting levels in left-to-right order", () => {
    expect(flattenArray([1, [2, 3], [4, 5, [6]]])).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it("handles empty nested arrays", () => {
    expect(flattenArray([[[]]])).toEqual([]);
  });
});

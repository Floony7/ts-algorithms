import { describe, expect, it } from "@jest/globals";
import range  from "./range.js";

describe("range", () => {
  it("builds an ascending range with the default step", () => {
    expect(range(1, 5)).toEqual([1, 2, 3, 4]);
  });
  it.todo("builds a descending range with a negative step");
  it.todo("throws when the step is 0");
});


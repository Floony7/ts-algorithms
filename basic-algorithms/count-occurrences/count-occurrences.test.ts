import { describe, expect, it } from "@jest/globals";
import { countOccurrences } from "./count-occurrences.js";

describe("countOccurrences", () => {
  it.todo("returns the number of string pattern matches in the text string");

  it("returns 0 for an empty search term", () => {
    expect(countOccurrences("hello world", "")).toBe(0);
  });
});

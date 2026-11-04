import { describe, expect, it } from "@jest/globals";
import { countVowels } from "./count-vowels.js";

describe("countVowels", () => {
  it("returns the number of vowels in the text string", () => {
    expect(countVowels("dedododododedadada!")).toBe(9);
  });
});

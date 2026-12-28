import { describe, expect, it } from "@jest/globals";
import "./arr-prototype-filter.js";

describe("Array.prototype.myFilter", () => {
  it("keeps matching values in order and leaves the input unchanged", () => {
    const input = [3, 2, 1, 2];
    expect(input.myFilter((n) => n % 2)).toEqual([3, 1]);
    expect(input).toEqual([3, 2, 1, 2]);
    expect([].myFilter(Boolean)).toEqual([]);
  });

  it("passes the index, original array and callback context", () => {
    const input = ["a", "b"];
    const result = input.myFilter(function (this: number, value, index, array) {
      expect(array).toBe(input);
      expect(value).toBe(input[index]);
      return index === this;
    }, 1);
    expect(result).toEqual(["b"]);
  });

  it("skips holes and ignores appended items but visits explicit undefined", () => {
    const input = new Array<number | undefined>(2);
    input[1] = undefined;
    expect(input.myFilter((_, index) => {
      if (index === 1) input.push(3);
      return true;
    })).toStrictEqual([undefined]);
  });
});

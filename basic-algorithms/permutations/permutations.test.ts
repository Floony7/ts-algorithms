import { describe, expect, it } from "@jest/globals";
import { permutations } from './permutations.js';

describe("permutations", () => {
    it("should create an array of all permutations of a given input string", () => {
        expect(permutations("abc")).toEqual(["abc", "acb", "bac", "bca", "cab", "cba"]);
    })
})
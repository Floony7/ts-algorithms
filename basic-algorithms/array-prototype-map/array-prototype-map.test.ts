import { describe, expect, it } from "@jest/globals";
import "./array-prototype-map.js";

const identity = <T>(element: T) => element;
const squared = (element: number) => element * element;

describe("Array prototype filter", () => {
    it("should keep the same value when using an identity callback", () => {
        expect([10].myMap(identity)).toEqual([10]);
    });

    it("should return an array of squares of each number in the array", () => {
        expect([1, 2, 3, 4].myMap(squared)).toEqual([1, 4, 9, 16]);
    });
})
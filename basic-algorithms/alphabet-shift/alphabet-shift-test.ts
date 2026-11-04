import { describe, expect, it } from "@jest/globals";
import { alphabetShift } from "./alphabet-shift.js";

describe("alphabetShift", () => {
  it("shifts lowercase letters forward", () => {
    expect(alphabetShift("abc")).toBe("bcd");
  });
  it("wraps z and Z back to the start of the alphabet", () => {
    expect(alphabetShift("xyz")).toBe("yza");
  });
  it("leaves non-letter characters unchanged", () => {
    expect(alphabetShift("hello, world!")).toBe("ifmmp, xpsme!");
  });
});

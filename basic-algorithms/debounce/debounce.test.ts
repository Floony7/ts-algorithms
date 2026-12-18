import { describe, expect, it } from "@jest/globals";
import { debounce } from "./debounce.js";

describe("debounce", () => {
  it.todo("waits for the delay before invoking the callback");
  it.todo("resets the delay on each call and uses the latest arguments");
  it.todo("preserves the latest call's this context");
  it.todo("can schedule another invocation after the previous one finishes");
  it.todo("keeps timers independent for separate wrappers");
  it.todo("defers a zero-delay callback until a later timer turn");
  it.todo("rejects negative and non-finite delays");
});

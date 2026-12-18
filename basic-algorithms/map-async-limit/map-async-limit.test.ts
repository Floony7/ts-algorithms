import { describe, expect, it, jest } from "@jest/globals";
import { mapAsyncLimit } from "./map-async-limit.js";

describe("mapAsyncLimit", () => {
  it("maps mocked API responses in input order with at most two requests in flight", async () => {
    type User = { id: number; name: string };

    // Each promise stands in for a pending API request. The test decides
    // when each response arrives; no network requests or timers are needed.
    const pending = new Map<number, (user: User) => void>();
    const fetchUser = jest.fn<(id: number) => Promise<User>>(
      (id) => new Promise<User>((resolve) => pending.set(id, resolve)),
    );

    const result = mapAsyncLimit([1, 2, 3, 4], fetchUser, 2);

    expect(fetchUser.mock.calls).toEqual([[1], [2]]);

    // Request 2 finishes first, freeing exactly one slot for request 3.
    pending.get(2)!({ id: 2, name: "Bob" });
    await Promise.resolve();
    expect(fetchUser.mock.calls).toEqual([[1], [2], [3]]);

    // Request 1 is still pending: request 4 must wait for another slot.
    pending.get(3)!({ id: 3, name: "Charlie" });
    await Promise.resolve();
    expect(fetchUser.mock.calls).toEqual([[1], [2], [3], [4]]);

    pending.get(4)!({ id: 4, name: "Diana" });
    pending.get(1)!({ id: 1, name: "Alice" });

    // Results must follow input order, regardless of response order.
    await expect(result).resolves.toEqual([
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
      { id: 3, name: "Charlie" },
      { id: 4, name: "Diana" },
    ]);
  });
  it("never runs more than limit mapper calls concurrently", () => {
    
  });
  it.todo("handles an empty input and a limit larger than the input length");
  it.todo("runs sequentially when the limit is one");
  it.todo("rejects non-positive, fractional, and non-finite limits");
  it.todo("rejects when a mapper fails and stops scheduling new items");
});

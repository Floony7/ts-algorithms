# Challenge: Debounce

## Instructions
Implement `debounce(fn, delayMs)` to return a trailing-edge wrapper. Each call resets a timer; invoke `fn` only after no new calls arrive for `delayMs` milliseconds. Use the most recent arguments and `this` context. The wrapper returns `void`.

Require a finite, non-negative delay, throwing a `RangeError` when creating the wrapper otherwise. A zero delay still schedules asynchronously. Leading-edge execution, cancellation, and returning callback results are outside this challenge.

## Hints
- Keep a timer handle in a closure.
- Clear the previous timer whenever the wrapper is called.
- Use a regular function to capture the caller's `this` and `apply` to forward it.

## Tests
- Use Jest fake timers to test timing without real waits; restore real timers afterward.
- Verifies delayed execution and timer resets with the latest arguments.
- Preserves `this` and supports repeated bursts of calls.
- Keeps separate wrappers independent.
- Handles zero delay and rejects negative or non-finite delays.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function debounce<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => void,
  delayMs: number,
): (this: This, ...args: Args) => void {
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError("Delay must be finite and non-negative");
  }

  let timer: ReturnType<typeof setTimeout> | undefined;

  return function (this: This, ...args: Args): void {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      fn.apply(this, args);
    }, delayMs);
  };
}
```

### Explanation
The closure stores one timer per wrapper. Every call replaces it, so only the latest call's callback remains scheduled. The arrow callback captures the wrapper's arguments and receiver. Clearing the stored handle before invoking `fn` also allows the callback to schedule another invocation safely.
</details>

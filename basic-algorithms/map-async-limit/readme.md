# Challenge: Map Async Limit

## Instructions
Implement `mapAsyncLimit(items, mapper, limit)` to asynchronously transform an array with at most `limit` mapper calls in flight. Pass each item and its original index to the mapper. Return results in input order, even when operations finish in a different order.

Require a positive integer limit, including for empty input; reject invalid limits with a `RangeError`. Return an empty array for empty input with a valid limit. If a mapper throws or rejects, reject the result and stop scheduling new items after the failure is observed. Already-running operations may finish; cancellation is not required.

## Hints
- Share an iterator between a fixed number of async workers.
- Store each result at its original index.
- Track failures so other workers stop taking new items.

## Tests
- Preserves order despite different completion times.
- Tracks active mapper calls to verify the concurrency cap.
- Handles empty arrays, a limit of one, and oversized limits.
- Rejects invalid limits and propagates mapper failures.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export async function mapAsyncLimit<T, R>(
  items: readonly T[],
  mapper: (item: T, index: number) => Promise<R>,
  limit: number,
): Promise<R[]> {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new RangeError("Limit must be a positive integer");
  }

  const entries = items.entries();
  const results: R[] = new Array(items.length);
  let failed = false;

  async function worker(): Promise<void> {
    while (!failed) {
      const next = entries.next();
      if (next.done) return;
      const [index, item] = next.value;
      try {
        results[index] = await mapper(item, index);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker()),
  );
  return results;
}
```

### Explanation
Each worker takes one entry synchronously, then waits for its mapper before taking another. The worker count caps concurrency, while writing to the original index preserves order. A failure flag prevents additional scheduling once a rejection is observed. The result uses O(n) space and the workers use O(min(limit, n)) additional space.
</details>

# Challenge: Range

## Instructions
Given a start number, an end number, and an optional step, return an array containing the sequence of numbers from start to end, including both endpoints when the step lands on the end.

## Hints
- Decide whether the range should count upward or downward based on the start, end, and step.
- A step of `0` cannot make progress.
- Stop before passing the end value.

## Tests
- Builds an ascending range with the default step.
- Builds a descending range with a negative step.
- Throws when the step is `0`.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function range(start: number, end: number, step = 1): number[] {
  if (step === 0) {
    throw new Error("Step cannot be 0");
  }

  const values: number[] = [];

  if (step > 0) {
    for (let value = start; value <= end; value += step) {
      values.push(value);
    }
  } else {
    for (let value = start; value >= end; value += step) {
      values.push(value);
    }
  }

  return values;
}
```

### Explanation
The solution rejects a zero step, then loops in the direction implied by the step. It keeps adding values until the next value would pass the end boundary.
</details>


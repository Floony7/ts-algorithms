# Challenge: Find Missing Number

## Instructions
Given an array containing the numbers from `1` to `n` with exactly one number missing, return the missing number.

## Hints
- The expected total from `1` to `n` can be calculated with a formula.
- Compare the expected total to the actual total.

## Tests
- Returns the missing number from a sorted array.
- Returns the missing number from an unsorted array.
- Handles missing values at the edges of the range.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function findMissingNumber(numbers: number[]): number {
  const max = numbers.length + 1;
  const expectedTotal = (max * (max + 1)) / 2;
  const actualTotal = numbers.reduce((total, number) => total + number, 0);

  return expectedTotal - actualTotal;
}
```

### Explanation
If one number is missing from `1` through `n`, the input length is `n - 1`. Calculate the full expected total, subtract the actual total, and the difference is the missing number.
</details>


# Challenge: Two Sum

## Instructions
Given an array of numbers and a target sum, return the indices of the two numbers that add up to the target.

## Hints
- Store numbers you have already seen with their index.
- For each number, check whether its complement already exists.

## Tests
- Returns the expected pair of indices for a standard input.
- Does not reuse the same element twice.
- Handles duplicate values.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function twoSum(numbers: number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let index = 0; index < numbers.length; index += 1) {
    const number = numbers[index];
    const complement = target - number;
    const complementIndex = seen.get(complement);

    if (complementIndex !== undefined) {
      return [complementIndex, index];
    }

    seen.set(number, index);
  }

  throw new Error("No pair found");
}
```

### Explanation
The map stores each number's index as you scan the array. When the complement has already been seen, the current index and saved index form the answer.
</details>


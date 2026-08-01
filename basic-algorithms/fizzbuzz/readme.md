# Challenge: FizzBuzz

## Instructions
Return the FizzBuzz sequence from `1` through `n`.

## Hints
- Check divisibility by both `3` and `5` before checking them separately.
- Convert ordinary numbers to strings in the returned array.

## Tests
- Returns numbers as strings for ordinary values.
- Returns `"Fizz"` for multiples of `3`.
- Returns `"Buzz"` for multiples of `5`.
- Returns `"FizzBuzz"` for multiples of both `3` and `5`.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function fizzbuzz(n: number): string[] {
  const result: string[] = [];

  for (let number = 1; number <= n; number += 1) {
    if (number % 15 === 0) {
      result.push("FizzBuzz");
    } else if (number % 3 === 0) {
      result.push("Fizz");
    } else if (number % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(String(number));
    }
  }

  return result;
}
```

### Explanation
The loop builds the sequence one item at a time. Multiples of `15` are checked first because they are divisible by both `3` and `5`.
</details>


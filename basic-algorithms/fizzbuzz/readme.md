# Challenge: FizzBuzz

## Instructions
Return the FizzBuzz sequence from `1` through `n`.

### Function signature
```ts
/**
 * Returns an array of numbers from 1 to the number passed in.
 * @param {number} num - The number to loop up to.
 * @returns {Array<string | number>} - The array of strings or numbers.
 */
function fizzBuzzArray(num: number): Array<string | number>;

## Hints
- Check divisibility by both `3` and `5` before checking them separately.
- Convert ordinary numbers to strings in the returned array.

## Tests
- Returns numbers as strings for ordinary values.
- Returns `"Fizz"` for multiples of `3`.
- Returns `"Buzz"` for multiples of `5`.
- Returns `"FizzBuzz"` for multiples of both `3` and `5`.

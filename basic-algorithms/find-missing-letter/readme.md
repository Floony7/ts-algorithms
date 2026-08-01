# Challenge: Find Missing Letter

## Instructions
Given an array of consecutive letters with exactly one letter missing, return the missing letter.

### Function Signature
```ts
/**
 * Returns the missing letter in an array of consecutive letters.
 * @param {string[]} arr - An array of consecutive letters.
 * @returns {string} - The missing letter.
 */
function findMissingLetter(arr: string[]): string;
```

### Examples
```ts
findMissingLetter(['a', 'b', 'c', 'd', 'f']); // => "e"
findMissingLetter(['O', 'Q', 'R', 'S']); // => "P"
findMissingLetter(['t', 'u', 'v', 'w', 'x', 'z']); // => "y"
```

## Tests
- Returns the missing lowercase letter.
- Returns the missing uppercase letter.
- Handles the missing letter at different positions in the sequence.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function findMissingLetter(letters: string[]): string {
  for (let index = 1; index < letters.length; index += 1) {
    const previousCode = letters[index - 1].charCodeAt(0);
    const currentCode = letters[index].charCodeAt(0);

    if (currentCode - previousCode > 1) {
      return String.fromCharCode(previousCode + 1);
    }
  }

  throw new Error("No missing letter found");
}
```

### Explanation
Compare each letter with the one before it. When the character code jumps by more than one, the missing letter is the character between them.
</details>


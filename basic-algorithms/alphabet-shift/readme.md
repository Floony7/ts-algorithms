# Challenge: Alphabet Shift

## Instructions
Given a string, shift each alphabetic character one position forward in the alphabet. Wrap `z` to `a` and `Z` to `A`, leaving non-letter characters unchanged.

## Hints
- Character codes can help identify lowercase and uppercase letter ranges.
- Use modulo-style wraparound for the final letter of each alphabet.
- Build a new string rather than modifying the original.

## Tests
- Shifts lowercase letters forward.
- Wraps `z` and `Z` back to the start of the alphabet.
- Leaves punctuation, spaces, and numbers unchanged.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function alphabetShift(text: string): string {
  return [...text]
    .map((character) => {
      if (character >= "a" && character <= "z") {
        return character === "z" ? "a" : String.fromCharCode(character.charCodeAt(0) + 1);
      }

      if (character >= "A" && character <= "Z") {
        return character === "Z" ? "A" : String.fromCharCode(character.charCodeAt(0) + 1);
      }

      return character;
    })
    .join("");
}
```

### Explanation
The solution checks each character against lowercase and uppercase alphabet ranges. Letters move forward by one character code, with explicit wraparound for `z` and `Z`; anything outside those ranges is returned unchanged.
</details>


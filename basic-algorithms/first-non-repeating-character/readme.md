# Challenge: First Non-Repeating Character

## Instructions
Given a string, return the first character that appears exactly once. Return `null` when every character repeats.

## Hints
- Count each character first.
- Walk the string again to find the first character with a count of `1`.

## Tests
- Returns the first unique character.
- Returns `null` when all characters repeat.
- Treats uppercase and lowercase characters as different characters.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function firstNonRepeatingCharacter(value: string): string | null {
  const counts = new Map<string, number>();

  for (const character of value) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }

  for (const character of value) {
    if (counts.get(character) === 1) {
      return character;
    }
  }

  return null;
}
```

### Explanation
The first pass records how often each character appears. The second pass preserves the original order and returns the first character with a count of one.
</details>


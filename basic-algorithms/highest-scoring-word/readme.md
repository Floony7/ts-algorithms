# Challenge: Highest Scoring Word

## Instructions
Given a sentence of lowercase words, return the word with the highest score. Each letter scores according to its position in the alphabet: `a = 1`, `b = 2`, through `z = 26`.

## Hints
- Split the sentence into words.
- Convert each character to a numeric score using its character code.
- If two words tie, keep the first highest-scoring word.

## Tests
- Returns the highest-scoring word in a sentence.
- Keeps the first word when multiple words tie.
- Handles a single-word sentence.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export function highestScoringWord(sentence: string): string {
  const words = sentence.split(" ");
  let bestWord = "";
  let bestScore = 0;

  for (const word of words) {
    const score = [...word].reduce((total, character) => {
      return total + character.charCodeAt(0) - 96;
    }, 0);

    if (score > bestScore) {
      bestWord = word;
      bestScore = score;
    }
  }

  return bestWord;
}
```

### Explanation
The solution scores each word by summing its letters' alphabet positions. It updates the best word only when a strictly higher score appears, which naturally preserves the first word in a tie.
</details>


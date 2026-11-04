# Challenge: Count Vowel Occurrences

## Instructions
Given a string, return the number of vowels in the string.
A string with no vowels should return `0`.

### Examples
```ts
countVowels("Lucy loled lol"); // => 4
countVowels("the quick brown fox"); // => 5
```

## Tests
- Finds the number of vowels in the text string.
- Returns `0` for an empty string.

## Possible Solutions
- Iterate over the text and check to see if each character is in an array of the vowels
- Use a Set for the vowels so we can use the `Set.has()` method
- Employ a simple regular expression for the vowels and check the length of the resulting match array
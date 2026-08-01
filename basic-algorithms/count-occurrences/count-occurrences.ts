export function countOccurrences(text: string, pattern: string): number {
  let count = 0;

if (!pattern) return 0;

let index = text.indexOf(pattern);

while (index !== -1) {
  count++;
  index = text.indexOf(pattern, index + 1);
}

  return count;
}


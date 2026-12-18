export type NestedArray<T> = readonly (T | NestedArray<T>)[];

// Explicit narrowing (value is NestedArray<T>) so TypeScript knows the item in the else block is not of that type
function isNestedArray<T>(value: T | NestedArray<T>): value is NestedArray<T> {
  return Array.isArray(value);
}

export function flattenArray<T>(items: NestedArray<T>): T[] {
  let result: T[] = [];
  for (const item of items) {
    if (isNestedArray(item)) {
      result = result.concat(flattenArray(item));
    } else {
      result.push(item);
    }
  }
  return result;
}

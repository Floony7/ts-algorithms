# Challenge: Flatten

## Instructions
Implement `flatten(items)` to turn a nested array into a new, one-dimensional array. Flatten every array level and preserve the left-to-right order of non-array values. Do not mutate the input or use `Array.prototype.flat` or `flatMap`.

Assume dense arrays with no circular references and nesting shallow enough for recursion. Non-array values, including objects, are leaves; preserve their values and references. Use an explicit union type argument for mixed leaf types when necessary, such as `flatten<number | string>([1, ["two"]])`.

## Hints
- Define a recursive type for nested arrays.
- Visit each element and use `Array.isArray` to identify nested arrays.
- Append leaves to a single result array.

## Tests
- Flattens several nesting levels in order.
- Handles empty arrays, including nested empty arrays.
- Returns a new array without changing the input.
- Preserves duplicates, falsy values, mixed types, and object references.

<details>
<summary>Solution & Explanation</summary>

### Solution Code

```ts
export type NestedArray<T> = readonly (T | NestedArray<T>)[];

export function flatten<T>(items: NestedArray<T>): T[] {
  const result: T[] = [];

  function visit(values: NestedArray<T>): void {
    for (const value of values) {
      if (Array.isArray(value)) {
        visit(value as NestedArray<T>);
      } else {
        result.push(value as T);
      }
    }
  }

  visit(items);
  return result;
}
```

### Explanation
Depth-first traversal visits nested arrays in place, appending only leaves to the result. The assertions bridge TypeScript's narrowing of generic readonly arrays after the runtime array check. Each entry is visited once, giving O(n) time, O(k) output space for k leaves, and O(d) call stack space for nesting depth d.
</details>

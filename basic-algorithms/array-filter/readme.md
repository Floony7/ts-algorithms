# Array filter

Implement `array.myFilter(predicate, thisArg?)`. Return a new array containing the values for which the predicate returns a truthy result. Keep their original order.

```ts
import "./arr-filter.js";

[1, 2, 3, 4].myFilter((n) => n % 2 === 0); // [2, 4]
```

## Hints

- Extend the global `Array<T>` interface and install the method on `Array.prototype`.
- Save the initial length. Check whether each index exists before reading it.

## Tests

The suite checks ordering, preservation of the input, empty arrays, callback arguments and context, holes, explicit `undefined`, and appended values.

<details>
<summary>Solution</summary>

The declaration tells TypeScript how to type the call. Importing the module runs `Object.defineProperty`, which installs the method without making it appear in `for...in` loops. The regular function receives the calling array as `this`. The predicate receives its own context through `call`.

```ts
type Predicate<T> = (value: T, index: number, array: T[]) => unknown;

declare global {
  interface Array<T> {
    myFilter(predicate: Predicate<T>, thisArg?: unknown): T[];
  }
}

export function myFilter<T>(
  this: T[],
  predicate: Predicate<T>,
  thisArg?: unknown,
): T[] {
  if (typeof predicate !== "function") {
    throw new TypeError("myFilter expects a function");
  }

  const result: T[] = [];
  const length = this.length;
  for (let index = 0; index < length; index++) {
    if (!(index in this)) continue;

    // The index exists, even if its value is explicitly undefined.
    const value = this[index] as T;
    if (predicate.call(thisArg, value, index, this)) {
      result.push(value);
    }
  }
  return result;
}

Object.defineProperty(Array.prototype, "myFilter", {
  value: myFilter,
  writable: true,
  configurable: true,
  enumerable: false,
});
```

For a constant-time predicate, the loop takes O(n) time and uses O(k) space for k matches.

</details>

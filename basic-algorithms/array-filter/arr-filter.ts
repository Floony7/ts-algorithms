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

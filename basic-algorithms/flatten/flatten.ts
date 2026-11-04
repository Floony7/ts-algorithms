export type NestedArray<T> = readonly (T | NestedArray<T>)[];

export function flatten<T>(items: NestedArray<T>): T[] {
  throw new Error("Not implemented");
}

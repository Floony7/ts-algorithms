export function debounce<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => void,
  delayMs: number,
): (this: This, ...args: Args) => void {
  throw new Error("Not implemented");
}

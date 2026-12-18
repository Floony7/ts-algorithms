export default function inRange(
  value: number,
  startParam: number,
  endParam?: number,
): boolean {
const [start, end] = endParam === undefined ? [0, startParam] : [startParam, endParam];

return Math.min(start, end) >= value && value < Math.max(start, end);
}
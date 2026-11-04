import { flatten } from "./flatten.js";

const result = flatten<number>([1, [2, [3, 4]], [], 5]);

console.log(result);

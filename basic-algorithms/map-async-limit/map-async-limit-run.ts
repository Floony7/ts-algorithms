import { mapAsyncLimit } from "./map-async-limit.js";

const result = await mapAsyncLimit([1, 2, 3, 4], async (value) => value * 2, 2);

console.log(result);

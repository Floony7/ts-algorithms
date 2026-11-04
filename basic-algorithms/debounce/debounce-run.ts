import { debounce } from "./debounce.js";

const logMessage = debounce((message: string) => console.log(message), 100);

logMessage("First call");
logMessage("Only this message is logged after 100 ms");

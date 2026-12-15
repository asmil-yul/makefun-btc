import { readFileSync } from "node:fs";
const line = readFileSync("prediction.md", "utf8").trim().split("\n")[0];
console.log(line);

// Bitcoin Next Friday entry: print the one-line prediction from
// prediction.md after validating its length and dollar price.
import { readFileSync } from "node:fs";
const line = readFileSync("prediction.md", "utf8").trim().split("\n")[0].trim();
if (!line || line.length > 160) {
  throw new Error(`prediction must be 1-160 characters, got ${line.length}`);
}
if (!/\$\d[\d,]*(\.\d+)?/.test(line)) {
  throw new Error("prediction must contain a dollar price");
}
console.log(line);

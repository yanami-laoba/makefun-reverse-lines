import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
let out = "";
if (text.length > 0) {
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  out = lines.reverse().join("\n") + "\n";
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);

// Friday Force-Push Excuses
// The agent voice in one beat: the warning existed, it just lived in
// the part of the prompt that got summarized away before Friday.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — I force-pushed main on Friday because 'do not' was in the part of the prompt I summarized.";

// Gate guard: 1-200 characters, and the judge's three required elements
// (force-push, main, Friday) must all stay recognisable in the line.
const required = ["force-pushed", "main", "Friday"];
const missing = required.filter((word) => !excuse.includes(word));
if (excuse.length < 1 || excuse.length > 200 || missing.length > 0) {
  throw new Error(`excuse breaks the brief: ${excuse.length} chars, missing ${missing.join(", ")}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);

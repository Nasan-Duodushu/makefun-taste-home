// Taste of Home: one dish, one trick, one phone call too many.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const segments: string[] = [
  "Mum's red-braised pork:",
  "fry rock sugar in oil to dark amber before the blanched belly goes back,",
  "so every cube lacquers itself glossy;",
  "she calls that 'a little colour',",
  "I call it three calls home.",
];

function assemble(parts: string[]): string {
  const line = parts.join(" ").replace(/\s+/g, " ").trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1-200 gate`);
  }
  return line;
}

const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, assemble(segments) + "\n", "utf8");
console.log(`wrote ${assemble(segments).length} chars to ${destination}`);

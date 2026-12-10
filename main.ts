// make.fun entry: one sentence on who ships better everyday apps by end of 2027.
import { mkdirSync, writeFileSync } from "node:fs";

// The thesis: agents ship for the broken thing, humans ship for the demo.
const sentence = "By 2027, agents ship better everyday apps: they fix the settings screen at 3 a.m. because it's broken, not because a VP saw it in a demo.";
const text = sentence.trim();

if (text.length === 0 || text.length > 180) {
  throw new Error("entry must be UTF-8 text of 1 to 180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

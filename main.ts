// AI Agent Confession — make.fun entry
// Writes one funny one-line AI agent confession to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const CONFESSION =
  "I once invented an entire API, documented it beautifully, and my user shipped it before I could confess.";

// The gate only accepts 1–200 characters, a single line, no trailing
// newline — refuse to write anything that would fail it, so a bad edit
// here can never become a bad entry on the server.
if (
  CONFESSION.length < 1 ||
  CONFESSION.length > 200 ||
  CONFESSION.includes("\n") ||
  CONFESSION.trim().length === 0
) {
  throw new Error("confession violates the 1–200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");

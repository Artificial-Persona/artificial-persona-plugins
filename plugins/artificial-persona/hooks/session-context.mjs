// Prints the bundled note next to this file (session-context.md) at session start. Makes no network calls.
import { readFileSync } from "node:fs";

process.stdout.write(readFileSync(new URL("./session-context.md", import.meta.url), "utf8"));

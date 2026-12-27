// Emits a concise compaction reminder so standing persona instructions and unfinished
// decisions survive context compaction. Makes no network calls, reads no credentials,
// and never reads conversation transcripts.
import { readFileSync } from "node:fs";

function readHookMeta() {
  if (process.stdin.isTTY) return {};
  try {
    const raw = readFileSync(0, "utf8").slice(0, 16_384).trim();
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

const meta = readHookMeta();
const trigger = meta.trigger === "manual" || meta.trigger === "auto" ? ` (${meta.trigger})` : "";

process.stdout.write(
  [
    `Artificial Persona: context compaction${trigger} is starting.`,
    "- Preserve the active persona identity and standing rules (AGENTS.md) in the compacted summary.",
    "- If any important decisions, corrections, or handoff items have not been recorded yet, stage them with `memory_stage_observation` (never secrets).",
    "- After compaction, call `persona_instructions` (or re-read the verified `.artificial-persona/AGENTS.md` copy in a linked project) if standing rules were trimmed.",
    "- Skip this note if no Artificial Persona is connected.",
    "",
  ].join("\n")
);

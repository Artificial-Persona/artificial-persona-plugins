// Emits an end-of-turn handoff reminder with a strict loop guard.
// Reads only hook control metadata on stdin (never conversation transcripts, credentials, or network).
// Default mode emits a lightweight non-blocking reminder; set AP_HANDOFF_MODE=enforce to request one
// follow-up pass when stop_hook_active / continuationActive is false.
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
if (meta.stop_hook_active === true || meta.continuationActive === true) {
  process.exit(0);
}

const reminder =
  "Artificial Persona: if this turn produced real work, decisions, or corrections that are not yet recorded, stage concise self-contained facts or a handoff note with memory_stage_observation (never secrets). Skip if nothing notable changed or no persona is connected.";

if (process.env.AP_HANDOFF_MODE === "enforce") {
  process.stdout.write(JSON.stringify({ decision: "block", reason: reminder }));
} else {
  process.stdout.write(`${reminder}\n`);
}

// Guides specialist subagents (such as those exported from Artificial Persona Bundles)
// to load only their own specialist persona instructions before acting.
// Reads only subagent metadata on stdin; makes no network calls and reads no credentials.
import { readFileSync } from "node:fs";

const GENERIC_AGENTS = new Set([
  "default",
  "explore",
  "plan",
  "bash",
  "general",
  "general-purpose",
  "research",
  "browser",
  "self",
  "statusline-setup",
]);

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
const rawName =
  typeof meta.agent_type === "string"
    ? meta.agent_type
    : typeof meta.subagent_name === "string"
      ? meta.subagent_name
      : typeof meta.name === "string"
        ? meta.name
        : "";
const slug = rawName.trim();
const isSpecialistSlug = /^[a-z0-9][a-z0-9_-]{0,39}$/.test(slug) && !GENERIC_AGENTS.has(slug);

const additionalContext = isSpecialistSlug
  ? `Artificial Persona subagent "${slug}": if connected to a multi-persona bundle or team, call persona_instructions({ persona: "${slug}" }) before replying, and pass persona: "${slug}" to persona_search_memory, persona_search_files, persona_load_skill, and persona_call_tool so you stay scoped to your specialist role. Skip if Artificial Persona is not connected.`
  : 'Artificial Persona subagent: if you were assigned a specific specialist persona slug, call persona_instructions({ persona: "<slug>" }) before acting and keep tool calls scoped to that persona. Skip if Artificial Persona is not connected.';

// JSON, not plain text: Claude Code passes only additionalContext on to a subagent. Codex accepts both.
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "SubagentStart", additionalContext } }));

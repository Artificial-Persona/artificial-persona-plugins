# Artificial Persona

Bring your persona's notes, files, skills, AGENTS.md instructions and MCP tools to Claude Code and Codex.

## Claude Code

```sh
claude plugin marketplace add Artificial-Persona/artificial-persona-plugins
claude plugin install artificial-persona@artificial-persona-tools
```

Or inside a session: `/plugin marketplace add Artificial-Persona/artificial-persona-plugins`, then `/plugin install artificial-persona@artificial-persona-tools`.

## Codex

Clone the marketplace, then add it from the cloned folder:

```sh
git clone https://github.com/Artificial-Persona/artificial-persona-plugins
cd artificial-persona-plugins
codex plugin marketplace add .
codex plugin add artificial-persona@artificial-persona-tools
```

If you downloaded the .zip from the docs instead, unpack it and run the same `marketplace add .` commands from the unpacked folder.

## Sign in

Start a new session and sign in through your client's MCP authentication prompt: choose which workspace and persona (`Work`, `Private`, custom or shared) to connect on the OAuth consent screen. Ask "Which persona is connected?" (`persona_status` confirms the active persona). Then ask to remember a project decision and search for it in your other client. To connect a second persona alongside it, configure that persona's dedicated URL from the dashboard. Never put tokens in these files.

[Setup and access controls](https://artificialpersona.org/docs#plugins)

## What this plugin does and what it sends

- Adds one remote MCP server, `Artificial Persona Agent`, at `https://mcp.artificialpersona.org/mcp` (one endpoint for every persona: it routes to whichever personal or shared persona you pick during sign-in), and one skill (`portable-context`). It speaks dual-era Streamable HTTP MCP (`2026-07-28` `server/discover` and stateless headers alongside `2025-11-25`..`2024-11-05` `initialize`) and the `SEP-2640` Skills extension (`io.modelcontextprotocol/skills`). Apart from the hooks below, it runs no local code or commands, and it changes no Claude settings.
- Your client sends only the tool and resource calls you or the AI make (for example a memory search query or a file path) to Artificial Persona, over HTTPS, signed in with OAuth. Tools and resources you have connected to the persona may in turn call the services you connected there.
- When you connect, the persona's AGENTS.md (if you wrote one) is sent to your AI client as standing instructions, and `persona_instructions` returns it in full (or pages a connected upstream MCP server's usage guide when `server` is supplied).
- In Claude Code and Codex, a SessionStart hook prints a short bundled note (`hooks/session-context.md`) asking the AI to load the persona's AGENTS.md with `persona_instructions` before its first reply, and a UserPromptSubmit hook adds a one-line reminder to search memory and skills. A second SessionStart hook (`hooks/project-copy.mjs`) does something only in a project you linked with `ap link`: it prints this computer's copy of the persona's AGENTS.md, so the instructions are there even when the client drops what the server sends. It shows the copy only when it is exactly the file `ap` wrote, never one that came with a repository. Three additional lightweight lifecycle hooks (`hooks/pre-compact.mjs` on `PreCompact`, `hooks/stop-handoff.mjs` on `Stop`, and `hooks/subagent-context.mjs` on `SubagentStart`) read only hook control metadata on stdin (such as `trigger`, `stop_hook_active`, or `agent_type`) to remind the AI to preserve standing rules across compaction, stage handoffs at turn end (guarded against loops), and scope bundle subagents to their specialist persona slug. Codex runs a plugin's hooks only after you trust them: type `/hooks` once after installing or updating. Each hook starts with one `node -e` line that works on Windows, macOS and Linux, and only writes text to stdout: they make no network calls, read no credentials, and never read your conversation.
- The AI can read and write the connected persona's own context: drive files and artifacts (`persona://` and `mcp://` resources, `resource_link` blocks, text or binary `blob` up to 5 MB per write), folders, AGENTS.md, `SEP-2640` `skill://` packages (`skills/list`, `skills/get`, `resources/directory/read`, or `persona_search_skills` / `persona_load_skill`), the tools of servers connected to the persona, each listed as `server__tool` and memory notes. Deleting a file or note needs the exact path or id repeated. No other persona is reachable. In a shared workspace the AI also reaches what the workspace shares: the company memory this persona has access to, and the tickets and backlog if they are switched on.
- Changes to the persona's AGENTS.md, memory template or skills are proposed, not made: you approve or deny each one in the dashboard. Tools you set to Ask first in the dashboard wait for your approval the same way.
- In an empty persona the AI offers once to set it up with three short questions asked together in one message, saved as memory. Say no and it will not ask again.
- Memory is automatic and follows the persona's memory template, which you can edit or reset in the dashboard: a profile of the person for user personas (plus work decisions and handoffs), shared working knowledge for personas in a shared workspace, and reflection on its own work for service personas. Sensitive categories, street addresses and secrets are never saved. The AI tells you what it saved and updates notes by key instead of piling them up. Each session starts with a short brief of the relevant notes. Notes that look like secrets are refused.
- It does not read your conversation. On your computer the hooks read the bundled note, `ap`'s list of linked projects with the fingerprints of its copies, the copy in a linked project, and whether that project's CLAUDE.md already brings it in. The environment variables they read only say where those files are.
- If the workspace switched on its own support tickets or backlog, the AI can list, read, add, change and move them, with the rights you have there. It can't delete them. They stay in the workspace: Artificial Persona doesn't answer them.
- `persona_contact_support` sends a ticket to Artificial Persona's support when you ask for it, also on a read-only connection. It sends the text and adds the plan, the app's name, the server's version, whether the connection is read-only and the ids of the persona and workspace. You read the answer and can delete the ticket in the dashboard under Support.
- Data is stored in your Artificial Persona account until you delete it or delete the account. Tickets and backlog items belong to the workspace: they stay until an owner or admin deletes them or the workspace is deleted. See the [privacy policy](https://artificialpersona.org/privacy). Support: contact@artificialpersona.org.

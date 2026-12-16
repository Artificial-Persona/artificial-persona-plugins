# Artificial Persona

Bring your Work persona's notes, files, skills and MCP tools to Claude Code and Codex.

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

Start a new session and sign in to the Work endpoint through your client's MCP authentication prompt. Ask "Which persona is connected?" Then ask to remember a project decision and search for it in your other client. To use Private instead, configure the separate URL from the dashboard. Never put tokens in these files.

[Setup and access controls](https://artificialpersona.org/docs#plugins)

## What this plugin does and what it sends

- Adds one remote MCP server, `Artificial Persona Agent`, at `https://mcp.artificialpersona.org/p/work/mcp`, and one skill (`portable-context`). It runs no local code, hooks or commands, and changes no Claude settings.
- Your client sends only the tool calls you or the AI make (for example a memory search query or a file path) to Artificial Persona, over HTTPS, signed in with OAuth. Tools you have connected to the persona may in turn call the services you connected there.
- When you connect, the persona's AGENTS.md (if you wrote one) is sent to your AI client as standing instructions, and the `persona_instructions` tool returns it in full.
- In Claude Code, a SessionStart hook prints a short bundled note (`hooks/session-context.md`) asking Claude to load the persona's AGENTS.md with `persona_instructions` before its first reply. The hook only runs `cat` on that file: it makes no network calls and reads no credentials.
- It does not read your conversation, your computer or your environment variables. Notes are saved only when you ask for it.
- Data is stored in your Artificial Persona account until you delete it or delete the account. See the [privacy policy](https://artificialpersona.org/privacy). Support: contact@artificialpersona.org.

# Artificial Persona Admin

Manage Artificial Persona from Claude Code, Claude or Codex the way the dashboard does: workspaces, teams and members, personas, drive files (create, upload, download), skills, AGENTS.md instructions, memory notes, MCP connections and plugins, usage and the audit log.

Sign-in, passwords, two-factor, API keys, MCP connection credentials, single sign-on and payments stay in the dashboard.

## Claude Code

```sh
claude plugin marketplace add Artificial-Persona/artificial-persona-plugins
claude plugin install artificial-persona-admin@artificial-persona-tools
```

## Codex

```sh
git clone https://github.com/Artificial-Persona/artificial-persona-plugins
cd artificial-persona-plugins
codex plugin marketplace add .
codex plugin add artificial-persona-admin@artificial-persona-tools
```

## Sign in

Start a new session and sign in through your client's MCP authentication prompt. The consent page is read-only unless you tick "Also allow changes". Team tools need the owner or admin role in that team. Disconnect it any time under Access and security → Connected AI apps in the dashboard. Never put tokens in these files.

[Setup and access controls](https://artificialpersona.org/docs#plugins)

## What this plugin does and what it sends

- Adds one remote MCP server, `Artificial Persona Admin`, at `https://mcp.artificialpersona.org/admin/mcp` (supporting dual-era Streamable HTTP MCP `2026-07-28` `server/discover` and stateless headers alongside `2025-11-25`..`2024-11-05` `initialize`), and one skill (`workspace-admin`). It runs no local code, hooks or commands, and changes no Claude settings.
- Your client sends only the tool calls the AI makes (for example a team slug, an email address to invite, or a persona name) to Artificial Persona over HTTPS, signed in with OAuth. Inviting someone makes Artificial Persona email them an invitation.
- Read-only by default: tools carry MCP safety annotations (`readOnlyHint`, `destructiveHint`), and read-only connections expose read tools while refusing mutations. Changes work only if you ticked "Also allow changes" when connecting, and `admin_update_connection` can only tighten upstream tool access (never widen it). Team changes are recorded in the team audit log, and team roles apply exactly as in the dashboard.
- Deleting a persona, file, note, connection, member or team needs the exact name repeated as confirmation.
- Uploads through a tool call are limited to 5 MB (`contentBase64`); file operations return `resource_link` metadata and 15-minute signed download links.
- Installing a plugin can add only the servers you choose. Publishing to the marketplace stays in the dashboard.
- It does not read your conversation, your computer or your environment variables.
- See the [privacy policy](https://artificialpersona.org/privacy). Support: contact@artificialpersona.org.

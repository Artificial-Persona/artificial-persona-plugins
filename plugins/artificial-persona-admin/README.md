# Artificial Persona Admin

Manage Artificial Persona from Claude Code, Claude or Codex the way the dashboard does: workspaces and members, personas, drive files (create, upload, download), skills, AGENTS.md instructions, memory notes, MCP connections and plugins, usage and the audit log.

The plugin cannot manage sign-in, passwords, two-factor authentication, API keys, MCP connection credentials, single sign-on or payments.

## Claude (web, desktop app and Cowork)

1. Open **Customize > Plugins > Add > Add marketplace** and enter `https://github.com/Artificial-Persona/artificial-persona-plugins`.
2. Add **Artificial Persona Admin**, open its **Connectors** tab and sign in.

To upload a file instead, download [artificial-persona-admin-claude.zip](https://artificialpersona.org/artificial-persona-admin-claude.zip) and choose **Add > Upload plugin**. Don't unzip it.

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

Start a new session and sign in through your client's MCP authentication prompt. The consent page is read-only unless you tick "Also allow changes". In a shared workspace you can do what your role allows in the dashboard: managing members, invitations and personas needs the owner or admin role. Disconnect it any time under Access and security → Connected AI apps in the dashboard. Never put tokens in these files.

[Setup and access controls](https://artificialpersona.org/docs#plugins)

## Try it

- "Show this week's usage for my workspace and who has pending invitations."
- "List my personas and which MCP servers each one is connected to."
- "Create a persona called Support with instructions to answer in a friendly tone. Show me the plan first."

## What this plugin does and what it sends

- Adds one remote MCP server, `Artificial Persona Admin`, at `https://mcp.artificialpersona.org/admin/mcp` (supporting dual-era Streamable HTTP MCP `2026-07-28` `server/discover` and stateless headers alongside `2025-11-25`..`2024-11-05` `initialize`), and one skill (`workspace-admin`). It runs no local code, hooks or commands, and changes no Claude settings.
- Your client sends only the tool calls the AI makes (for example a workspace slug, an email address to invite, or a persona name) to Artificial Persona over HTTPS, signed in with OAuth. Inviting someone makes Artificial Persona email them an invitation.
- Read-only by default: tools carry MCP safety annotations (`readOnlyHint`, `destructiveHint`), and read-only connections expose read tools while refusing mutations. Changes work only if you ticked "Also allow changes" when connecting, and `admin_update_connection` can only tighten upstream tool access (never widen it). On a connection with several accounts, `admin_list_connection_accounts` shows them (never their keys); `admin_update_connection_account` renames an account directly, but changing what it may run (access mode, routing, strict, default) waits for the owner's approval in the dashboard. Changes to a shared workspace are recorded in its audit log, and its roles apply exactly as in the dashboard.
- Changing what a persona's sessions follow (AGENTS.md, the memory template, skills) waits for the owner, who sees the content in the dashboard and approves it there. An approval covers only that content, once.
- Deleting a persona, file, note, connection, member or workspace needs the exact name repeated as confirmation.
- Bulk changes go through `admin_plan` (a read-only preview of a manifest) and `admin_apply`, which runs only the plan you approved, identified by its `planId`. Manifests create and update personas, AGENTS.md, skills, text files, plugins and connections, invite new members and give members more personas; they never delete, remove access or widen a connection. `admin_export` writes the current setup as a manifest (never credentials, memory or activity).
- Uploads through a tool call are limited to 5 MB (`contentBase64`); file operations return `resource_link` metadata and 15-minute signed download links.
- Installing a plugin can add only the servers you choose. Publishing to the marketplace stays in the dashboard.
- It does not read your conversation, your computer or your environment variables.
- Shared workspaces can keep their own support tickets and backlog. The AI can switch these on or off, work with the items, and export them as XML through a link that works for 15 minutes. Deleting one needs its number repeated. Members can work with the tickets they may read and with the backlog; switching, exporting and deleting need the owner or admin role.
- `admin_contact_support` sends a ticket to Artificial Persona's support when you ask for it, also on a read-only connection. It sends the text and adds the plan, the app's name, the server's version and whether the connection is read-only. You read the answer and can delete the ticket in the dashboard under Support.
- See the [privacy policy](https://artificialpersona.org/privacy). Support: contact@artificialpersona.org.

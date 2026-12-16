# Artificial Persona Admin

Manage your Artificial Persona workspaces from Claude Code, Claude or Codex: list personas, check usage, see team members and pending invitations, read the audit log, and, if you allow it, invite people and create personas.

It does not read any persona's notes, files or tools (use the Artificial Persona plugin for that), and it cannot delete anything, remove members, change roles or touch billing.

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

Start a new session and sign in through your client's MCP authentication prompt. The consent page is read-only unless you tick "Also allow changes". Team tools need the owner or admin role in that team. Revoke access any time under Connected apps in the app. Never put tokens in these files.

[Setup and access controls](https://artificialpersona.org/docs#plugins)

## What this plugin does and what it sends

- Adds one remote MCP server, `Artificial Persona Admin`, at `https://mcp.artificialpersona.org/admin/mcp`, and one skill (`workspace-admin`). It runs no local code, hooks or commands, and changes no Claude settings.
- Your client sends only the tool calls the AI makes (for example a team slug, an email address to invite, or a persona name) to Artificial Persona over HTTPS, signed in with OAuth. Inviting someone makes Artificial Persona email them an invitation.
- Read-only by default. Changes (invite, cancel invitation, create persona) work only if you ticked "Also allow changes" when connecting. Each change is recorded in the team audit log.
- It does not read your conversation, your computer or your environment variables, and cannot read persona notes, files or tools.
- See the [privacy policy](https://artificialpersona.org/privacy). Support: contact@artificialpersona.org.

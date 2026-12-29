<!-- This file is published from the Artificial Persona app repo (plugins-repo/README.md) by the sync workflow. Edit it there, not here. -->

<p align="center">
  <a href="https://artificialpersona.org"><img src="assets/banner.png" alt="Artificial Persona: your persona, in every AI client. Memory, files, AGENTS.md instructions, skills and MCP tools that move with you between Claude Code and Codex." width="100%"></a>
</p>

<p align="center">
  <a href="https://artificialpersona.org">Website</a> ·
  <a href="https://artificialpersona.org/docs#plugins">Docs</a> ·
  <a href="https://artificialpersona.org/privacy">Privacy</a> ·
  <a href="mailto:contact@artificialpersona.org">Support</a>
</p>

# Artificial Persona plugins

The official plugin marketplace for [Artificial Persona](https://artificialpersona.org), for **Claude Code**, **Cursor**, and **Codex**. Connect a persona once and every client you use shares the same memory, files, AGENTS.md instructions, skills and connected MCP tools.

<p align="center">
  <img src="assets/features.png" alt="Memory: decisions and preferences saved once, recalled in every client. Drive: a shared drive for notes, docs, datasets and artifacts. Skills: your SKILL.md packages, searchable and loaded on demand. MCP tools: servers connected once to the persona, signed in for you." width="100%">
</p>

## The plugins

| | Plugin | What it does |
| --- | --- | --- |
| <img src="plugins/artificial-persona/.claude-plugin/icon.png" alt="" width="40"> | [**Artificial Persona**](plugins/artificial-persona/README.md)<br>`artificial-persona` | Connects one persona to your AI client. The AI reads and writes its drive files, AGENTS.md, skills and memory notes, and uses the MCP tools you connected to it. |
| <img src="plugins/artificial-persona-admin/.claude-plugin/icon.png" alt="" width="40"> | [**Artificial Persona Admin**](plugins/artificial-persona-admin/README.md)<br>`artificial-persona-admin` | Manages your workspaces the way the dashboard does: members, personas, files, skills, AGENTS.md, memory, MCP connections, usage and the audit log. Read-only unless you allow changes. |

Both are in the `artificial-persona-tools` marketplace. Most people only need **Artificial Persona**.

## Install

You need an Artificial Persona account. [Sign up free](https://artificialpersona.org).

### Claude (web, desktop app and Cowork)

Open **Customize > Plugins > Add > Add marketplace**, enter `https://github.com/Artificial-Persona/artificial-persona-plugins` and add the plugin you want. Then open its **Connectors** tab and sign in.

A ZIP of this whole repository can't be uploaded as a plugin, because it holds two. To upload a file, use [artificial-persona-claude.zip](https://artificialpersona.org/artificial-persona-claude.zip) or [artificial-persona-admin-claude.zip](https://artificialpersona.org/artificial-persona-admin-claude.zip) with **Add > Upload plugin**.

### Claude Code

```sh
claude plugin marketplace add Artificial-Persona/artificial-persona-plugins
claude plugin install artificial-persona@artificial-persona-tools
```

Or inside a session: `/plugin marketplace add Artificial-Persona/artificial-persona-plugins`, then `/plugin install artificial-persona@artificial-persona-tools`.

For the admin plugin, install `artificial-persona-admin@artificial-persona-tools` the same way.

### Codex

Clone this repository, then add the marketplace from the cloned folder:

```sh
git clone https://github.com/Artificial-Persona/artificial-persona-plugins
cd artificial-persona-plugins
codex plugin marketplace add .
codex plugin add artificial-persona@artificial-persona-tools
```

For the admin plugin, add `artificial-persona-admin@artificial-persona-tools` too.

### Cursor

This repository ships `.cursor-plugin/marketplace.json` and per-plugin `.cursor-plugin/plugin.json` manifests for the Cursor Plugin Marketplace. You can also connect directly in Cursor via remote MCP (`https://mcp.artificialpersona.org/mcp` for Agent, `https://mcp.artificialpersona.org/admin/mcp` for Admin) or test locally by copying `plugins/artificial-persona` into `~/.cursor/plugins/local/artificial-persona`.

### Official MCP Registry

Each plugin folder includes a `server.json` manifest (`io.github.Artificial-Persona/artificial-persona` and `io.github.Artificial-Persona/artificial-persona-admin`) targeting the Streamable HTTP endpoints for `registry.modelcontextprotocol.io`.

### Any other MCP client

The plugins wrap remote MCP servers, so any client that supports remote MCP with OAuth can connect without them:

- Persona: `https://mcp.artificialpersona.org/mcp`
- Admin: `https://mcp.artificialpersona.org/admin/mcp`

## Sign in

<p align="center">
  <img src="assets/how-it-works.png" alt="How it works: Claude Code, Codex or any MCP client connects to one endpoint, mcp.artificialpersona.org/mcp, signed in with OAuth 2.1 and PKCE. You pick the persona on the consent screen, and your other personas stay separate. The persona carries memory, drive files, skills, MCP tools and AGENTS.md instructions." width="100%">
</p>

1. Start a new session and open the MCP sign-in. In Claude Code, run `/mcp` and choose **Artificial Persona Agent**.
2. Sign in, then pick the workspace and persona (`Work`, `Private`, a custom one or a shared persona) on the consent screen.
3. Ask *"Which persona is connected?"* to confirm.
4. Try it: ask the AI to remember a project decision, then ask about it from your other client.

Tokens are kept by your client after OAuth sign-in. Never put tokens in these files. Disconnect an app any time under **Access and security → Connected AI apps** in the dashboard.

## What the plugins send

- **Only the calls the AI makes.** A memory search, a file path, a tool call: sent to Artificial Persona over HTTPS, signed in with OAuth. Tools you connected to the persona may in turn call the services you connected there.
- **No local code, apart from short startup notes.** In Claude Code and Codex, the persona plugin's hooks print a bundled note asking the AI to load the persona's AGENTS.md before its first reply, a one-line reminder with each prompt and, in a project you linked with `ap link`, this computer's own copy of those instructions. They make no network calls and read no credentials. The admin plugin runs no local code at all.
- **Nothing from your computer is sent.** The plugins don't read your conversation, and the hooks open only `ap`'s list of linked projects and the files in the project you linked. They change no client settings.
- **One persona at a time.** The AI can't reach any persona but the one you picked. In a shared workspace it also reaches what the workspace shares: company memory this persona has access to, and tickets and a backlog if they are switched on. Deleting a file or note needs the exact path or id repeated, and changes to AGENTS.md, the memory template or pinned skills wait for your approval in the dashboard.

Each plugin's README has the full details: [Artificial Persona](plugins/artificial-persona/README.md) · [Artificial Persona Admin](plugins/artificial-persona-admin/README.md).

Data stays in your Artificial Persona account until you delete it or the account. Tickets and backlog items belong to the workspace: they stay until an owner or admin deletes them or the workspace is deleted. See the [privacy policy](https://artificialpersona.org/privacy).

## Support

Email [contact@artificialpersona.org](mailto:contact@artificialpersona.org), or read the [docs](https://artificialpersona.org/docs#plugins).

This repository is published automatically from the Artificial Persona app. Pull requests here are overwritten, so please send changes and bug reports by email.

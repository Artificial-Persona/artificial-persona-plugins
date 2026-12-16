# Artificial Persona plugins

Plugins that connect [Artificial Persona](https://artificialpersona.org) to your AI coding tools. One persona keeps your notes, files, skills and MCP tools, and every client you connect sees the same context.

| Plugin | What it does |
|---|---|
| [`artificial-persona`](plugins/artificial-persona) | Connects your Work persona over MCP and adds a skill for recalling decisions, saving handoffs and finding tools, skills and files. |

## Install in Claude Code

```sh
claude plugin marketplace add Artificial-Persona/artificial-persona-plugins
claude plugin install artificial-persona@artificial-persona-tools
```

Inside a session you can also run `/plugin marketplace add Artificial-Persona/artificial-persona-plugins`.

## Install in Codex

See [plugins/artificial-persona](plugins/artificial-persona#codex).

## Privacy and security

The plugin contains no credentials. You sign in through your client's MCP authentication prompt, and the endpoint is `https://mcp.artificialpersona.org`. See the [privacy policy](https://artificialpersona.org/privacy) and the [docs](https://artificialpersona.org/docs#plugins).

## Contributing

This repository is published from the Artificial Persona app repository. Open an issue here or [contact us](https://artificialpersona.org/contact); changes made directly here are overwritten on the next sync.

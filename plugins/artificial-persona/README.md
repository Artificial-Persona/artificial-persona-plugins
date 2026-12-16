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

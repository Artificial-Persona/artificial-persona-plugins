# Artificial Persona

Bring your persona's memory, files, skills, instructions and connected tools to Claude. Save a decision once, and find it again in Claude, Claude Code and any other AI app you connect to the same persona.

## Get started

1. Create a free account at [artificialpersona.org](https://artificialpersona.org).
2. Add this plugin, open its **Connectors** tab and connect **Artificial Persona Agent**.
3. On the sign-in page, choose the workspace and the persona Claude may use, such as Work or Private.
4. Ask "Which persona is connected?" to check it.

## Try it

- "Remember that we chose Postgres for the billing project because we need row-level security."
- "What did we decide about the billing project, and when?"
- "Find the onboarding checklist in my persona's files and list the steps still open."

## What this plugin contains

- One remote connector, Artificial Persona Agent, at `https://mcp.artificialpersona.org/mcp`.
- One skill, `portable-context`, which explains how to use the persona's memory, files, skills and tools.

It runs nothing on your computer and changes no Claude settings.

## What it sends and stores

- Claude sends only the tool calls it makes, such as a search query, a note to save or a file path, to Artificial Persona over HTTPS. You sign in with OAuth. The plugin doesn't send your conversation.
- Notes and files that Claude saves are stored in your Artificial Persona account. Claude can save short notes about decisions, corrections and finished work without being asked each time, following a memory template you can edit. In a personal persona the default template also keeps a short profile of you, such as your name, age, city, languages, interests and strengths; edit the template to stop that. Claude tells you what it saved. Secrets and sensitive categories are never meant to be saved, and notes that look like secrets are refused.
- When you connect, the instructions you wrote for the persona are sent to Claude as your standing preferences.
- If you connected other services to the persona, their tools are listed too, and calling one sends that call to the service.
- Claude can reach only the persona you picked. In a shared workspace it also reaches what the workspace shares with that persona, such as company memory, tickets and the backlog.
- If you ask it to contact support, it sends your message with your plan, the app's name, the server version and the ids of the persona and workspace.

## What needs your approval

- Changes to the persona's instructions, memory template or skills wait until you approve them in the dashboard.
- Deleting a file or note needs its exact path or id repeated.
- Tools you set to ask first wait for your approval the same way.

## Keep, delete or disconnect

Your data stays until you delete it or your account. Tickets and backlog items belong to the workspace and stay until an owner or admin deletes them. To end Claude's access, open **Access and security**, then **Connected AI apps**, in the dashboard.

[Documentation](https://artificialpersona.org/docs#plugins) · [Privacy policy](https://artificialpersona.org/privacy) · [Support](https://artificialpersona.org/contact)

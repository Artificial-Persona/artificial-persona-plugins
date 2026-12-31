# Artificial Persona Admin

Manage Artificial Persona from Claude the way the dashboard does: workspaces and members, personas, files, skills, instructions, memory notes, connections, usage and the audit log.

This plugin signs in to your whole account. To use one persona's memory and files, add the Artificial Persona plugin instead.

## Get started

1. Create a free account at [artificialpersona.org](https://artificialpersona.org).
2. Add this plugin, open its **Connectors** tab and connect **Artificial Persona Admin**.
3. Leave **Also allow changes** unticked for read-only access, or tick it to let Claude make changes.

## Try it

- "Show this week's usage for my workspace and who has pending invitations."
- "List my personas and which connections each one has."
- "Create a persona called Support with instructions to answer in a friendly tone. Show me the plan first."

## What this plugin contains

- One remote connector, Artificial Persona Admin, at `https://mcp.artificialpersona.org/admin/mcp`.
- One skill, `workspace-admin`, which explains how to use the admin tools safely.

It runs nothing on your computer and changes no Claude settings.

## What it sends and stores

- Claude sends only the tool calls it makes, such as a workspace name, a persona name or an email address to invite, to Artificial Persona over HTTPS. You sign in with OAuth. The plugin doesn't send your conversation.
- It can read member names and email addresses, usage and the audit log of workspaces where your role allows it.
- Inviting someone makes Artificial Persona email them an invitation.
- If you ask it to contact support, it sends your message with your plan, the app's name, the server version and whether the connection is read-only.

## Limits

- It is read-only unless you allowed changes when you signed in, and your role in each workspace still applies.
- Deleting a persona, file, note, connection, member or workspace needs the exact name repeated.
- Changes to a persona's instructions, memory template or skills wait for the owner's approval in the dashboard.
- The plugin cannot manage passwords, two-factor sign-in, API keys, connection credentials or payments.

## Keep, delete or disconnect

Data stays in your Artificial Persona account until you delete it or the account. Tickets and backlog items belong to the workspace and stay until an owner or admin deletes them. To end Claude's access, open **Access and security**, then **Connected AI apps**, in the dashboard.

[Documentation](https://artificialpersona.org/docs#admin-plugin) · [Privacy policy](https://artificialpersona.org/privacy) · [Support](https://artificialpersona.org/contact)

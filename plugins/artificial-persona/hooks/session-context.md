Artificial Persona is installed in this session. The connected persona may have standing instructions from its owner (AGENTS.md), and connectors do not always pass them to you.

Before your first reply in this session, call the tool whose name ends in persona_instructions (from the Artificial Persona connector, which may be named "Artificial Persona Agent" or "persona-work"). If the tool is not loaded yet, search for "persona_instructions" first. If your client does not offer it, call the tool whose name ends in persona_status instead: its standingInstructions field holds the same text. Keep calling it with nextOffset until nextOffset is null, then follow the instructions it returns for the rest of the session, including how to introduce yourself.

If no such tool is available or the persona is not connected, continue normally and do not mention this note.

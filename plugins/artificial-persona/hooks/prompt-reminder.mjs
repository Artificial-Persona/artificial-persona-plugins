// Prints one line with each prompt. Reads nothing and makes no network calls.
process.stdout.write(
  "Artificial Persona: if this prompt touches past work, decisions, people or preferences, call persona_search_memory first; for a multi-step task, call persona_search_skills and load a matching skill before starting. Skip this if the persona is not connected."
);

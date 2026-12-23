/* WeebArtBench — results registry.
   Add one entry per model. Put each model's three outputs at
     results/<id>/legs.html
     results/<id>/chest.html
     results/<id>/portrait.html
   or point `files` at other paths. Leave a challenge out of `files`
   (or set it to null) if the model has no output for it yet.

   Example:
   {
     id: "claude-opus-5-5",
     name: "Claude Opus 5.5",
     lab: "Anthropic",
     date: "2026-12-10",
     // files: { legs: "results/claude-opus-5-5/legs.html", ... }  // optional override
   },
*/

window.WAB_RESULTS = [
  { id: "claude-haiku-5-5-medium", name: "Claude Haiku 5.5 Medium", lab: "Anthropic", date: "2026-12-10" },
  { id: "gpt-6-luna", name: "GPT 6 Luna Medium", lab: "OpenAI", date: "2026-12-10" },
  { id: "gpt-6-2-sol-medium", name: "GPT 6.2 Sol Medium", lab: "OpenAI", date: "2026-12-10" },
  { id: "claude-opus-5-5-medium", name: "Claude Opus 5.5 Medium", lab: "Anthropic", date: "2026-12-10" },
  { id: "gemini-4-neon-medium", name: "Gemini 4 Neon Medium", lab: "Google", date: "2026-12-10" },
  { id: "claude-sonnet-5-5-medium", name: "Claude Sonnet 5.5 Medium", lab: "Anthropic", date: "2026-12-10" },
  { id: "gpt-6-2-astra-medium", name: "GPT 6.2 Astra Medium", lab: "OpenAI", date: "2026-12-10" },
  { id: "gpt-6-3-astra-medium", name: "GPT 6.3 Astra Medium", lab: "OpenAI", date: "2026-12-11" },
  { id: "claude-sonnet-5-6-medium", name: "Claude Sonnet 5.6 Medium", lab: "Anthropic", date: "2026-12-22" },
  { id: "claude-opus-5-6-medium", name: "Claude Opus 5.6 Medium", lab: "Anthropic", date: "2026-12-22" },
];

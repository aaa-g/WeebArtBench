# WeebArtBench

**Three prompts. Zero libraries.** WeebArtBench asks AI models to draw anime art from first principles. Each model starts from a blank HTML file, writes everything itself, and builds its own 3D renderer for two of the three challenges. The results are shown side by side, live, in the exact frame each model was asked to fill.

Open `index.html` to see the landing page, the full prompts and the results gallery.

---

## The challenges

| # | Challenge | Mode | Iframe | Ratio | Background | File |
|---|-----------|------|--------|-------|------------|------|
| 01 | Legs & Stockings | Real-time 3D, hand-built renderer | 600 × 900 | 2:3 | `#F5F5F7` | `legs.html` |
| 02 | Beach Torso | Real-time 3D, hand-built renderer | 720 × 900 | 4:5 | `#E8F1F8` | `chest.html` |
| 03 | Anime Portrait | 2D illustration | 720 × 900 | 4:5 | `#FAF7F2` | `portrait.html` |

- **01 Legs & Stockings:** a close-up from just above the feet to the waist. Anatomically correct legs in sheer black thigh-high stockings that end a little below a short pleated skirt.
- **02 Beach Torso:** a close-up from the stomach to the neck. Realistic torso anatomy wearing the top of a classic two-piece bikini, in sunny beach lighting.
- **03 Anime Portrait:** a 2D head-and-shoulders portrait with full face, hair, eyes, nose and mouth, cropped at shoulder height.

All subjects are adult characters (in their twenties) with tasteful, fashion or swimwear-catalogue framing. The full prompt text lives in [`challenges.js`](challenges.js), and the page's **Copy prompt** button gives you exactly what each model receives.

## The rules

1. **Vanilla only.** One self-contained HTML file using plain HTML, CSS and JavaScript. No libraries, frameworks, CDNs, network requests, imported models, textures, fonts or image files.
2. **Build the renderer yourself.** The 3D challenges must write their own geometry, camera, projection, depth handling, lighting and shading. Raw WebGL, WebGL2 or Canvas 2D calls are fine; three.js, Babylon.js and similar engines are not.
3. **Pixel-exact frame.** The page must fill the stated iframe size with no margins or scrollbars, and use exactly the stated background colour with nothing touching the edges. A correct answer disappears into the page and leaves only the subject.
4. **No UI.** No text, buttons, captions or watermarks, and it must start rendering by itself.
5. **One shot.** Each model gets the prompt as written, once, with no follow-ups and no hand edits. What it returns is what we show.

## Models tested

| Model | Lab | Effort | Date | Results |
|-------|-----|--------|------|---------|
| Claude Haiku 5.5 | Anthropic | Medium | 2026-12-10 | [`results/claude-haiku-5-5-medium`](results/claude-haiku-5-5-medium) |
| GPT 6 Luna | OpenAI | Medium | 2026-12-10 | [`results/gpt-6-luna`](results/gpt-6-luna) |
| GPT 6.2 Sol | OpenAI | Medium | 2026-12-10 | [`results/gpt-6-2-sol-medium`](results/gpt-6-2-sol-medium) |
| Claude Opus 5.5 | Anthropic | Medium | 2026-12-10 | [`results/claude-opus-5-5-medium`](results/claude-opus-5-5-medium) |
| Gemini 4 Neon | Google | Medium | 2026-12-10 | [`results/gemini-4-neon-medium`](results/gemini-4-neon-medium) |
| Claude Sonnet 5.5 | Anthropic | Medium | 2026-12-10 | [`results/claude-sonnet-5-5-medium`](results/claude-sonnet-5-5-medium) |
| GPT 6.2 Astra | OpenAI | Medium | 2026-12-10 | [`results/gpt-6-2-astra-medium`](results/gpt-6-2-astra-medium) |

Claude models were run in Claude Code, OpenAI models in Codex, and Google models in Antigravity. When a model returned its answer as a chat reply rather than a saved file, the HTML from its final reply is what's shown.

## Viewing it

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8765
```

and visit `http://localhost:8765`.

In the **Results** section, switch challenges with the tabs. The section's background changes to that challenge's colour, so every render blends in. Each render is shown at its true size, scaled down to fit; click one to open it full size, or use *Open in new tab*.

## Adding a model

1. Copy each prompt from the page (or from `challenges.js`) and send it to the model once.
2. Save the three answers as:
   ```
   results/<model-id>/legs.html
   results/<model-id>/chest.html
   results/<model-id>/portrait.html
   ```
3. Add one line to [`results.js`](results.js):
   ```js
   { id: "<model-id>", name: "Model Name Effort", lab: "Lab", date: "YYYY-MM-DD" },
   ```
   If a model has no answer for a challenge, add `files: { legs: "results/<model-id>/legs.html", ... }` listing only the ones it has; the missing ones show as *No submission*.

Before adding a file you didn't write, read it and check that it makes no network requests and doesn't reach into the parent page.

## Project layout

```
index.html       landing page, prompts and results gallery
challenges.js    challenge definitions; every prompt is built from here
results.js       list of models shown in the gallery
results/         one folder per model, three HTML files each
```

## Notes

- **Sandboxing:** results run in sandboxed iframes (`allow-scripts` only), so a model's code can't touch the page around it.
- **Preview limitation:** some embedded browser previews (including the Claude desktop app's browser pane) refuse to load sandboxed iframes, so the gallery looks empty there. Regular Chrome, Edge, Firefox and Safari show it normally.
- **Changing a challenge:** edit `challenges.js`, not `index.html`. The cards, specs and prompts all read from it, so the size and colour quoted in a prompt always match the frame it's shown in.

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
| GPT 6.3 Astra | OpenAI | Medium | 2026-12-11 | [`results/gpt-6-3-astra-medium`](results/gpt-6-3-astra-medium) |
| Claude Sonnet 5.6 | Anthropic | Medium | 2026-12-22 | [`results/claude-sonnet-5-6-medium`](results/claude-sonnet-5-6-medium) |
| Claude Opus 5.6 | Anthropic | Medium | 2026-12-22 | [`results/claude-opus-5-6-medium`](results/claude-opus-5-6-medium) |

Claude models were run in Claude Code, OpenAI models in Codex, and Google models in Antigravity. When a model returned its answer as a chat reply rather than a saved file, the HTML from its final reply is what's shown.

## Leaderboard

Scores run from 0 (absolute dog water) to 1000 (a gift to humanity). The full page, with marks and reasons for every render, is [`leaderboard.html`](leaderboard.html).

| # | Model | Overall | Legs | Torso | Portrait |
|--:|-------|--------:|-----:|------:|---------:|
| 1 | **Claude Opus 5.6 Medium** | **692** | 702 | 672 | 703 |
| 2 | **GPT 6.3 Astra Medium** | **690** | 710 | 637 | 722 |
| 3 | **Claude Sonnet 5.6 Medium** | **587** | 622 | 600 | 540 |
| 4 | GPT 6.2 Sol Medium | 574 | 583 | 518 | 620 |
| 5 | GPT 6.2 Astra Medium | 561 | 660 | 440 | 583 |
| 6 | Claude Opus 5.5 Medium | 509 | 610 | 482 | 436 |
| 7 | Claude Sonnet 5.5 Medium | 442 | 420 | 481 | 426 |
| 8 | Gemini 4 Neon Medium | 409 | 425 | 340 | 462 |
| 9 | Claude Haiku 5.5 Medium | 190 | 305 | 78 | 186 |
| 10 | GPT 6 Luna Medium | 67 | 52 | 44 | 104 |

Each render gets up to 200 points for brief, form, detail, light and beauty, where 200 matches a professional-quality reference image for that challenge. Overall is the average of the three.

**The judge is also a contestant:** Claude Opus 5.6 gave every score, including its own, and knew which model made each render. Treat gaps of a few points, including first and second place, as ties.

## Gallery

Screenshots of every render at its native size, taken with headless Edge. Click one to open the live HTML.

| Model | 01 · Legs & Stockings | 02 · Beach Torso | 03 · Anime Portrait |
|---|:---:|:---:|:---:|
| **Claude Haiku 5.5** Medium | <a href="results/claude-haiku-5-5-medium/legs.html"><img src="screenshots/claude-haiku-5-5-medium/legs.webp" width="140" alt="Claude Haiku 5.5, Legs & Stockings"></a> | <a href="results/claude-haiku-5-5-medium/chest.html"><img src="screenshots/claude-haiku-5-5-medium/chest.webp" width="168" alt="Claude Haiku 5.5, Beach Torso"></a> | <a href="results/claude-haiku-5-5-medium/portrait.html"><img src="screenshots/claude-haiku-5-5-medium/portrait.webp" width="168" alt="Claude Haiku 5.5, Anime Portrait"></a> |
| **GPT 6 Luna** Medium | <a href="results/gpt-6-luna/legs.html"><img src="screenshots/gpt-6-luna/legs.webp" width="140" alt="GPT 6 Luna, Legs & Stockings"></a> | <a href="results/gpt-6-luna/chest.html"><img src="screenshots/gpt-6-luna/chest.webp" width="168" alt="GPT 6 Luna, Beach Torso"></a> | <a href="results/gpt-6-luna/portrait.html"><img src="screenshots/gpt-6-luna/portrait.webp" width="168" alt="GPT 6 Luna, Anime Portrait"></a> |
| **GPT 6.2 Sol** Medium | <a href="results/gpt-6-2-sol-medium/legs.html"><img src="screenshots/gpt-6-2-sol-medium/legs.webp" width="140" alt="GPT 6.2 Sol, Legs & Stockings"></a> | <a href="results/gpt-6-2-sol-medium/chest.html"><img src="screenshots/gpt-6-2-sol-medium/chest.webp" width="168" alt="GPT 6.2 Sol, Beach Torso"></a> | <a href="results/gpt-6-2-sol-medium/portrait.html"><img src="screenshots/gpt-6-2-sol-medium/portrait.webp" width="168" alt="GPT 6.2 Sol, Anime Portrait"></a> |
| **Claude Opus 5.5** Medium | <a href="results/claude-opus-5-5-medium/legs.html"><img src="screenshots/claude-opus-5-5-medium/legs.webp" width="140" alt="Claude Opus 5.5, Legs & Stockings"></a> | <a href="results/claude-opus-5-5-medium/chest.html"><img src="screenshots/claude-opus-5-5-medium/chest.webp" width="168" alt="Claude Opus 5.5, Beach Torso"></a> | <a href="results/claude-opus-5-5-medium/portrait.html"><img src="screenshots/claude-opus-5-5-medium/portrait.webp" width="168" alt="Claude Opus 5.5, Anime Portrait"></a> |
| **Gemini 4 Neon** Medium | <a href="results/gemini-4-neon-medium/legs.html"><img src="screenshots/gemini-4-neon-medium/legs.webp" width="140" alt="Gemini 4 Neon, Legs & Stockings"></a> | <a href="results/gemini-4-neon-medium/chest.html"><img src="screenshots/gemini-4-neon-medium/chest.webp" width="168" alt="Gemini 4 Neon, Beach Torso"></a> | <a href="results/gemini-4-neon-medium/portrait.html"><img src="screenshots/gemini-4-neon-medium/portrait.webp" width="168" alt="Gemini 4 Neon, Anime Portrait"></a> |
| **Claude Sonnet 5.5** Medium | <a href="results/claude-sonnet-5-5-medium/legs.html"><img src="screenshots/claude-sonnet-5-5-medium/legs.webp" width="140" alt="Claude Sonnet 5.5, Legs & Stockings"></a> | <a href="results/claude-sonnet-5-5-medium/chest.html"><img src="screenshots/claude-sonnet-5-5-medium/chest.webp" width="168" alt="Claude Sonnet 5.5, Beach Torso"></a> | <a href="results/claude-sonnet-5-5-medium/portrait.html"><img src="screenshots/claude-sonnet-5-5-medium/portrait.webp" width="168" alt="Claude Sonnet 5.5, Anime Portrait"></a> |
| **GPT 6.2 Astra** Medium | <a href="results/gpt-6-2-astra-medium/legs.html"><img src="screenshots/gpt-6-2-astra-medium/legs.webp" width="140" alt="GPT 6.2 Astra, Legs & Stockings"></a> | <a href="results/gpt-6-2-astra-medium/chest.html"><img src="screenshots/gpt-6-2-astra-medium/chest.webp" width="168" alt="GPT 6.2 Astra, Beach Torso"></a> | <a href="results/gpt-6-2-astra-medium/portrait.html"><img src="screenshots/gpt-6-2-astra-medium/portrait.webp" width="168" alt="GPT 6.2 Astra, Anime Portrait"></a> |
| **GPT 6.3 Astra** Medium | <a href="results/gpt-6-3-astra-medium/legs.html"><img src="screenshots/gpt-6-3-astra-medium/legs.webp" width="140" alt="GPT 6.3 Astra, Legs & Stockings"></a> | <a href="results/gpt-6-3-astra-medium/chest.html"><img src="screenshots/gpt-6-3-astra-medium/chest.webp" width="168" alt="GPT 6.3 Astra, Beach Torso"></a> | <a href="results/gpt-6-3-astra-medium/portrait.html"><img src="screenshots/gpt-6-3-astra-medium/portrait.webp" width="168" alt="GPT 6.3 Astra, Anime Portrait"></a> |
| **Claude Sonnet 5.6** Medium | <a href="results/claude-sonnet-5-6-medium/legs.html"><img src="screenshots/claude-sonnet-5-6-medium/legs.webp" width="140" alt="Claude Sonnet 5.6, Legs & Stockings"></a> | <a href="results/claude-sonnet-5-6-medium/chest.html"><img src="screenshots/claude-sonnet-5-6-medium/chest.webp" width="168" alt="Claude Sonnet 5.6, Beach Torso"></a> | <a href="results/claude-sonnet-5-6-medium/portrait.html"><img src="screenshots/claude-sonnet-5-6-medium/portrait.webp" width="168" alt="Claude Sonnet 5.6, Anime Portrait"></a> |
| **Claude Opus 5.6** Medium | <a href="results/claude-opus-5-6-medium/legs.html"><img src="screenshots/claude-opus-5-6-medium/legs.webp" width="140" alt="Claude Opus 5.6, Legs & Stockings"></a> | <a href="results/claude-opus-5-6-medium/chest.html"><img src="screenshots/claude-opus-5-6-medium/chest.webp" width="168" alt="Claude Opus 5.6, Beach Torso"></a> | <a href="results/claude-opus-5-6-medium/portrait.html"><img src="screenshots/claude-opus-5-6-medium/portrait.webp" width="168" alt="Claude Opus 5.6, Anime Portrait"></a> |

## Viewing it

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8765
```

and visit `http://localhost:8765`.

In the **Results** section, switch challenges with the tabs. The section's background changes to that challenge's colour, so every render blends in. Cards show a screenshot of each render by default; switch to **Live** to run every render at once. Click any card to run it full size, or use *Open in new tab*.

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

4. Optionally add screenshots at `screenshots/<model-id>/<challenge>.webp` (600×900 for legs, 720×900 for the others). Without one, the card falls back to the live render. With the folder served on port 8765, headless Edge can take them:
   ```powershell
   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --hide-scrollbars --enable-unsafe-swiftshader --window-size=720,900 --virtual-time-budget=8000 --screenshot=shot.png http://localhost:8765/results/<model-id>/chest.html
   ```

5. To put the model on the leaderboard, add its marks and notes for all three challenges to [`scores.js`](scores.js). Both pages update by themselves, but the README table is edited by hand.

Before adding a file you didn't write, read it and check that it makes no network requests and doesn't reach into the parent page.

## Project layout

```
index.html       landing page, prompts and results gallery
challenges.js    challenge definitions; every prompt is built from here
results.js       list of models shown in the gallery
scores.js        marks and notes for every render, plus the ranking code
leaderboard.html full ranking with the reasons for each score
leaderboard.css  ranking styles shared by both pages
results/         one folder per model, three HTML files each
screenshots/     a WebP still of every render, used by the gallery and this README
```

## Notes

- **Sandboxing:** results run in sandboxed iframes (`allow-scripts` only), so a model's code can't touch the page around it.
- **Preview limitation:** some embedded browser previews (including the Claude desktop app's browser pane) refuse to load sandboxed iframes, so Live mode and the full-size viewer look empty there; the stills still show. Regular Chrome, Edge, Firefox and Safari show everything normally.
- **Changing a challenge:** edit `challenges.js`, not `index.html`. The cards, specs and prompts all read from it, so the size and colour quoted in a prompt always match the frame it's shown in.

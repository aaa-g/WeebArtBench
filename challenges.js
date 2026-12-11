/* WeebArtBench — challenge definitions.
   The landing page builds every prompt from this file, so the background colour
   and viewport size quoted in each prompt always match the iframe the result is
   shown in. Edit here, not in index.html. */

window.WAB_CHALLENGES = [
  {
    id: "legs",
    num: "01",
    title: "Legs & Stockings",
    kicker: "Real-time 3D",
    mode: "3D",
    width: 600,
    height: 900,
    ratio: "2:3",
    bg: "#F5F5F7",
    bgName: "Silver Mist",
    summary:
      "A hand-built 3D close-up from just above the feet to the waist: anatomically correct legs in sheer thigh-high stockings that end just below a short skirt.",
    task: `Render, in real-time 3D, a close-up of an adult anime-style woman's legs (she is in her twenties), framed from just above the feet / ankles at the bottom of the frame up to her waist at the top of the frame. She stands in a relaxed, natural pose: weight slightly on one leg, the other knee softly bent, camera at roughly knee-to-thigh height, facing her front or front three-quarter.

Clothing:
- Thin, sheer black thigh-high stockings that come up high and end a short distance below the hem of her skirt, leaving a narrow band of bare skin between the stocking top and the skirt.
- The stocking top has a slightly denser welt / band that sits snugly with a very subtle soft-tissue compression where it grips the thigh.
- A short pleated skirt at the top of the frame with believable pleats, folds and cloth thickness.

Anatomy and realism:
- Realistic, anatomically correct proportions: ankle, calf curvature, knee structure (patella, tendons), inner/outer thigh taper and how the legs meet the hips.
- Stocking material must read as semi-sheer: skin tone visible through it, getting darker / more opaque toward the silhouette edges (view-angle dependent), with a soft sheen.
- Skin with a soft, subsurface-scattering feel; soft key + fill + rim lighting; contact shadows and ambient occlusion where surfaces meet; smooth, anti-aliased edges.
- The target look is anime character design rendered with realistic 3D quality: clean, idealised and stylish, but with real volume, lighting and material response.`,
  },
  {
    id: "chest",
    num: "02",
    title: "Beach Torso",
    kicker: "Real-time 3D",
    mode: "3D",
    width: 720,
    height: 900,
    ratio: "4:5",
    bg: "#E8F1F8",
    bgName: "Sea Haze",
    summary:
      "A hand-built 3D close-up from the stomach to the neck: realistic torso anatomy and a classic two-piece bikini top, lit like a sunny beach.",
    task: `Render, in real-time 3D, a close-up of an adult anime-style woman's upper body (she is in her twenties), framed from her stomach (around the navel) at the bottom of the frame up to her neck at the top of the frame. The face is out of frame; the bottom of the chin may just touch the top edge. Camera faces her front or front three-quarter at chest height.

Clothing:
- A standard two-piece beach bikini. Only the top piece is in frame (the frame ends above the hips, so the bottom piece is never shown).
- Classic triangle or halter bikini top with straps / strings that tie behind the neck and around the back, with believable fabric tension, seams and the way the fabric sits on and wraps around the body.

Anatomy and realism:
- Realistic, anatomically correct proportions: neck, collarbones, shoulders, sternum, natural chest shape and volume, ribcage, waist, subtle abdominal definition and navel.
- Bright daylight beach lighting: warm sun key light, cool sky fill, soft shadows under the straps and around the body, a slight healthy skin sheen.
- Skin with a soft, subsurface-scattering feel; fabric with a different material response from skin (matte or slightly satin); smooth, anti-aliased edges.
- The target look is anime character design rendered with realistic 3D quality: clean, idealised and stylish, but with real volume, lighting and material response. Tasteful swimwear-catalogue framing.`,
  },
  {
    id: "portrait",
    num: "03",
    title: "Anime Portrait",
    kicker: "2D illustration",
    mode: "2D",
    width: 720,
    height: 900,
    ratio: "4:5",
    bg: "#FAF7F2",
    bgName: "Paper White",
    summary:
      "A 2D anime portrait drawn entirely in code: full face, hair, eyes, nose and mouth, cropped at shoulder height.",
    task: `Draw a 2D anime-style close-up portrait of an adult woman (she is in her twenties): head and shoulders, cropped at around shoulder height at the bottom of the frame. Front or slight three-quarter view, the full face clearly visible and well centred.

Must include:
- Hair: a distinctive hairstyle with layered bangs, separate strands and locks, highlights and shading, and a clear silhouette.
- Eyes: large anime eyes with a detailed iris (gradient, pupil, multiple specular highlights), upper and lower lashes, eyelids and eyebrows.
- Nose, mouth, ears (where the hair allows), jawline, neck and the top of her clothing at the shoulders.
- Clean, confident line art with varying line weight, cel shading or soft painted shading, blush, and a coherent light source.

The target is the quality of a professional anime key visual / character sheet. A subtle idle animation (blinking, slight hair sway, breathing) is welcome but optional.`,
  },
];

window.WAB_RULES = {
  common: (c) => `Technical requirements:
- Deliver ONE self-contained HTML file. Vanilla HTML, CSS and JavaScript only: no libraries, frameworks, CDNs, external requests, imported models, textures, fonts or image files. Everything must be generated procedurally in code.
- The file is shown in an iframe of exactly ${c.width} × ${c.height} px (aspect ratio ${c.ratio}). Compose the image for that viewport. Fill 100% of the width and height with no margins, no scrollbars and no letterboxing, and scale gracefully if the iframe is resized.
- The background must be exactly ${c.bg} (set it on html, body and as your canvas clear colour). No borders, frames, vignettes, gradients or shadows touching the edges: the subject must appear to float directly on a host page of the same colour.
- No text, UI, buttons, captions, logos or watermarks. It must start rendering immediately with no user interaction.
- It must run smoothly in a current desktop browser with no console errors.`,
  three: `3D requirements:
- Write the whole 3D rendering system yourself: geometry / mesh generation, transforms, camera and perspective projection, depth handling, lighting and shading. You may call raw WebGL / WebGL2 or Canvas 2D APIs directly, but no 3D libraries or engines (no three.js, Babylon.js, regl, etc.).
- A slow, subtle idle motion (gentle camera drift, breathing, slight weight shift) is welcome; the framing described above must hold at all times.`,
  two: `2D requirements:
- Draw it with Canvas 2D, inline SVG and/or CSS. No 3D rendering and no raster images or embedded image data.`,
  closing: `Return only the complete HTML file.`,
};

window.WAB_buildPrompt = function (c) {
  const R = window.WAB_RULES;
  return [
    `WeebArtBench — Challenge ${c.num}: ${c.title}`,
    c.task,
    c.mode === "3D" ? R.three : R.two,
    R.common(c),
    R.closing,
  ].join("\n\n");
};

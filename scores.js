/* WeebArtBench — scores.
   Each render is marked out of 1000: five criteria, 200 points each, in the
   order of WAB_CRITERIA. 200 means it matches the reference image that defines
   1000 for that challenge. A model's overall score is the average of its three
   challenges. To add a model, add an entry with the same id as in results.js.
   A model needs all three challenges scored to appear on the leaderboard. */

window.WAB_CRITERIA = ["Brief", "Form", "Detail", "Light", "Beauty"];

window.WAB_SCORES = {
  "claude-opus-5-6-medium": {
    legs:     { marks: [176, 130, 140, 134, 122], note: "Crisp pleats, a natural bent knee and convincing sheen. Slim thighs with no soft squeeze at the stocking band." },
    chest:    { marks: [172, 132, 125, 125, 118], note: "Convincing anatomy, soft sunlight and neat stitching. The skin lacks fine detail, one armpit has dark specks and a cord is kinked." },
    portrait: { marks: [176, 130, 140, 130, 127], note: "A true three-quarter view with a braid and two-tone hair. The hair is slightly helmet-like." },
  },
  "gpt-6-3-astra-medium": {
    legs:     { marks: [162, 145, 134, 130, 139], note: "Closest to the reference in pose and thigh shape, with elegant shine. The waist is cropped and the knees look bruised." },
    chest:    { marks: [164, 118, 122, 112, 121], note: "Glowing skin and lovely fabric. Seam lines at the arms, and slightly overexposed." },
    portrait: { marks: [172, 122, 152, 140, 136], note: "Superb hairpin, eyes and kimono. The jaw is very wide." },
  },
  "claude-sonnet-5-6-medium": {
    legs:     { marks: [164, 108, 122, 118, 110], note: "Very good stockings and striped skirt. Stiff, nearly symmetrical stance." },
    chest:    { marks: [166, 106, 118, 112, 98], note: "Great detail, necklace and hair. The narrow waist and muscles are overdone." },
    portrait: { marks: [158, 98, 94, 96, 94], note: "Clean and cheerful. The hair behind the neck is a flat block and the shirt is plain." },
  },
  "gpt-6-2-sol-medium": {
    legs:     { marks: [158, 110, 105, 108, 102], note: "Clean and solid. Barely defined knees and a wide stance." },
    chest:    { marks: [155, 92, 95, 92, 84], note: "Well-made top. A strap end sticks out, the elbows are banded and the light is dull." },
    portrait: { marks: [164, 108, 122, 118, 108], note: "Rich, painterly hair and lovely eyes. The earring sits on top of the hair." },
  },
  "gpt-6-2-astra-medium": {
    legs:     { marks: [172, 134, 120, 112, 122], note: "Great pose, belt and buckle. The stocking shading is a little flat." },
    chest:    { marks: [145, 78, 92, 62, 63], note: "Beautiful wave-pattern fabric. Visible mesh facets, a broken ring and floating clumps of hair." },
    portrait: { marks: [155, 104, 115, 105, 104], note: "Striking design and embroidery. Stiff jaw and flat shading on the face." },
  },
  "claude-opus-5-5-medium": {
    legs:     { marks: [156, 112, 122, 112, 108], note: "Lovely plaid and sheer fabric. The waist is cropped and she stands very straight." },
    chest:    { marks: [145, 82, 98, 85, 72], note: "Nice piping and seams. Abrupt bust shape and blown-out orange shading." },
    portrait: { marks: [144, 76, 72, 74, 70], note: "Appealing eyes. Scratchy bangs, a detached ear and a faint glow on the background." },
  },
  "claude-sonnet-5-5-medium": {
    legs:     { marks: [125, 62, 98, 78, 57], note: "Great plaid. The legs merge and lean, with jagged patches of light." },
    chest:    { marks: [146, 92, 84, 84, 75], note: "Solid volume. The straps hover, the band gapes and the skin looks like plastic." },
    portrait: { marks: [144, 78, 70, 70, 64], note: "Friendly but flat. Bowl-like bangs and glitchy lashes." },
  },
  "gemini-4-neon-medium": {
    legs:     { marks: [105, 88, 82, 75, 75], note: "Good skirt. Cropped at the shins, blotchy light, and the stockings barely read as black." },
    chest:    { marks: [112, 50, 80, 62, 36], note: "Good ribbed fabric. Holes in the neck and arms that end in stumps." },
    portrait: { marks: [146, 86, 76, 84, 70], note: "Tidy, with nice eyes. Long face, helmet-like hair and a dashed highlight." },
  },
  "claude-haiku-5-5-medium": {
    legs:     { marks: [105, 62, 50, 55, 33], note: "The sheer effect works. Fused legs, no real pleats and smudged stocking bands." },
    chest:    { marks: [30, 14, 12, 18, 4], note: "The whole torso is painted red, with tube arms and no real bikini." },
    portrait: { marks: [88, 28, 24, 34, 12], note: "Bulging eyes and broken bangs that show the scalp." },
  },
  "gpt-6-luna": {
    legs:     { marks: [25, 8, 7, 10, 2], note: "Cylinders with a gap in each leg. No pleats, no pose." },
    chest:    { marks: [20, 4, 7, 12, 1], note: "A barrel with straps." },
    portrait: { marks: [40, 10, 25, 24, 5], note: "The neck is disconnected from the head and the bangs float like feathers." },
  },
};

/* Ranked list, best first. by = "overall" or a challenge id. */
window.WAB_rank = function (by) {
  const ids = window.WAB_CHALLENGES.map(c => c.id);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const list = (window.WAB_RESULTS || []).filter(m => {
    const s = window.WAB_SCORES[m.id];
    return s && ids.every(id => s[id]);
  }).map(m => {
    const s = window.WAB_SCORES[m.id], parts = {};
    ids.forEach(id => { parts[id] = sum(s[id].marks); });
    const overall = Math.round(sum(Object.values(parts)) / ids.length);
    return { model: m, detail: s, parts, overall, score: by && by !== "overall" ? parts[by] : overall };
  });
  list.sort((a, b) => b.score - a.score || b.overall - a.overall);
  // equal scores share a rank
  list.forEach((r, i) => { r.rank = i && list[i - 1].score === r.score ? list[i - 1].rank : i + 1; });
  return list;
};

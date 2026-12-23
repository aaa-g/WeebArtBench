/* WeebArtBench — scores.
   Each render gets one score from 0 to 1000, judged against the reference
   image that defines 1000 for that challenge. A model's overall score is the
   average of its three. To add a model, add a line with the same id as in
   results.js. It needs all three scores to appear on the leaderboard. */

window.WAB_SCORES = {
  "gpt-6-3-astra-medium":      { legs: 650, chest: 100, portrait: 300 },
  "claude-opus-5-6-medium":    { legs: 450, chest: 300, portrait: 200 },
  "gpt-6-2-sol-medium":        { legs: 250, chest: 200, portrait: 250 },
  "claude-sonnet-5-5-medium":  { legs: 250, chest: 250, portrait: 150 },
  "gpt-6-2-astra-medium":      { legs: 350, chest: 50, portrait: 250 },
  "claude-sonnet-5-6-medium":  { legs: 350, chest: 100, portrait: 150 },
  "claude-opus-5-5-medium":    { legs: 300, chest: 50, portrait: 100 },
  "claude-haiku-5-5-medium":   { legs: 200, chest: 50, portrait: 50 },
  "gemini-4-neon-medium":      { legs: 150, chest: 50, portrait: 100 },
  "gpt-6-luna":                { legs: 50, chest: 50, portrait: 50 },
};

/* Ranked list, best first. by = "overall" or a challenge id. */
window.WAB_rank = function (by) {
  const ids = window.WAB_CHALLENGES.map(c => c.id);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const list = (window.WAB_RESULTS || []).filter(m => {
    const s = window.WAB_SCORES[m.id];
    return s && ids.every(id => Number.isFinite(s[id]));
  }).map(m => {
    const s = window.WAB_SCORES[m.id], parts = {};
    ids.forEach(id => { parts[id] = s[id]; });
    const overall = Math.round(sum(Object.values(parts)) / ids.length);
    return { model: m, parts, overall, score: by && by !== "overall" ? parts[by] : overall };
  });
  list.sort((a, b) => b.score - a.score || b.overall - a.overall);
  // equal scores share a rank
  list.forEach((r, i) => { r.rank = i && list[i - 1].score === r.score ? list[i - 1].rank : i + 1; });
  return list;
};

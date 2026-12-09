import { test } from "node:test";
import assert from "node:assert/strict";
import { STORIES } from "../kit/stories.js";
import { kit, hookStat, trimQuote, numbersIn, sourceNumbers, slides } from "../kit/build.js";

const S = Object.fromEntries(STORIES.map((s) => [s.id, s]));

test("15 published stories, each with a quote, a person and a link", () => {
  assert.equal(STORIES.length, 15);
  for (const s of STORIES) {
    assert.ok(s.quote.length > 40, s.id);
    assert.ok(s.who && s.role, s.id);
    assert.match(s.url, /^https:\/\/blog\.peakflo\.co\/en\//);
  }
});

test("the hook prefers monthly hours saved", () => {
  assert.equal(hookStat(S.ninjavan).value, "1k+");
  assert.equal(hookStat(S.vida).value, "124");
  assert.equal(hookStat(S.glints).value, "7");
});

test("quotes are cut at sentence ends, never mid-sentence", () => {
  for (const s of STORIES) {
    const q = trimQuote(s.quote, 170);
    assert.ok(/[.!?]$/.test(q) || q === s.quote.trim(), s.id);
    assert.ok(s.quote.startsWith(q.slice(0, 30)), s.id);
  }
});

test("no draft uses a number the story doesn't have", () => {
  const allowed = new Set(["5", "1", "2", "3", "4"]); // slide counter and "five minutes"
  for (const s of STORIES) {
    const k = kit(s);
    const src = sourceNumbers(s);
    const text = [k.linkedin, k.instagram, k.newsletter.subject, k.newsletter.body, k.g2, ...k.slides.flatMap((x) => [x.big, x.line, x.text, ...(x.items || []).flatMap((i) => [i.value, i.label])])].filter(Boolean).join(" ");
    for (const n of numbersIn(text)) assert.ok(src.has(n) || allowed.has(n), `${s.id}: ${n} isn't in the story`);
  }
});

test("every story makes five slides in the same order", () => {
  for (const s of STORIES) assert.deepEqual(slides(s).map((x) => x.kind), ["hook", "head", "stats", "quote", "cta"]);
});

test("LinkedIn hook fits above the fold and the post links the story", () => {
  for (const s of STORIES) {
    const p = kit(s).linkedin;
    assert.ok(p.split("\n")[0].length <= 140, s.id);
    assert.ok(p.includes(s.url), s.id);
  }
});

test("Instagram caption has no links and stays under the limit", () => {
  for (const s of STORIES) {
    const c = kit(s).instagram;
    assert.doesNotMatch(c, /https?:\/\//);
    assert.ok(c.length < 2200);
  }
});

test("newsletter subject is short and the blurb is under 90 words", () => {
  for (const s of STORIES) {
    const n = kit(s).newsletter;
    assert.ok(n.subject.length <= 90, s.id);
    assert.ok(n.body.split(/\s+/).length <= 90, `${s.id}: ${n.body.split(/\s+/).length}`);
  }
});

test("G2 ask greets the person by first name and leaves the link for a human", () => {
  const g = kit(S.inmobi).g2;
  assert.match(g, /^Hi Sahil,/);
  assert.match(g, /\[G2 review link\]/);
});
